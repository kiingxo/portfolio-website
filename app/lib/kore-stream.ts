import { OPENROUTER_BASE_URL, type Candidate } from './openrouter-models'

export type ChatMessage = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

/** Hands out the reply piece by piece; `null` means it is complete. */
export type TextSource = { next: () => Promise<string | null> }

export type Answer = {
  model: string
  /** The first piece of text, already read while picking the winner. */
  first: string
  source: TextSource
  abort: () => void
}

/** If the model in front has not started answering by now, the next one starts alongside it. */
const HEDGE_MS = 3500
/** A model that has not started answering by now is dropped. */
const ATTEMPT_TIMEOUT_MS = 20_000
/** Give up if no model has started answering by now. */
const TOTAL_BUDGET_MS = 40_000

type UpstreamError = Error & { status?: number }

function upstreamError(status: number, message: string): UpstreamError {
  const error: UpstreamError = new Error(message)
  error.status = status
  return error
}

/** Opens a streamed chat completion and exposes just its text. */
async function openCompletion(
  apiKey: string,
  candidate: Candidate,
  messages: ChatMessage[],
  signal: AbortSignal
): Promise<TextSource> {
  const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://kiingxoportfolio.vercel.app',
      'X-Title': 'Israel Soyombo Portfolio',
    },
    signal,
    cache: 'no-store',
    body: JSON.stringify({
      model: candidate.id,
      messages,
      temperature: 0.3,
      max_tokens: 1500,
      stream: true,
      ...(candidate.reasoning ? { reasoning: candidate.reasoning } : {}),
    }),
  })

  if (!res.ok || !res.body) {
    const body = await res.text().catch(() => '')
    throw upstreamError(res.status || 502, body.slice(0, 300))
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  const ready: string[] = []
  let buffer = ''
  let started = false
  let finished = false

  /** One server-sent-event line: `data: {json}`, `data: [DONE]`, or a `:` keep-alive comment. */
  const readLine = (line: string) => {
    if (line.indexOf('data:') !== 0) return
    const data = line.slice(5).trim()
    if (data === '[DONE]') {
      finished = true
      return
    }

    let chunk: {
      error?: { code?: unknown; message?: unknown }
      choices?: Array<{ delta?: { content?: unknown } }>
    }
    try {
      chunk = JSON.parse(data)
    } catch {
      return
    }
    if (chunk.error) {
      throw upstreamError(Number(chunk.error.code) || 502, String(chunk.error.message ?? ''))
    }

    const content = chunk.choices?.[0]?.delta?.content
    if (typeof content !== 'string' || !content) return
    // Whitespace before the first word is not an answer yet.
    const text = started ? content : content.replace(/^\s+/, '')
    if (!text) return
    started = true
    ready.push(text)
  }

  return {
    async next() {
      for (;;) {
        const text = ready.shift()
        if (text !== undefined) return text
        if (finished) return null

        const { done, value } = await reader.read()
        if (done) {
          finished = true
          continue
        }
        buffer += decoder.decode(value, { stream: true })
        let newline = buffer.indexOf('\n')
        while (newline !== -1) {
          readLine(buffer.slice(0, newline).trim())
          buffer = buffer.slice(newline + 1)
          newline = buffer.indexOf('\n')
        }
      }
    },
  }
}

/**
 * Starts the first candidate and takes whichever model begins answering first.
 * A model that fails is replaced at once; one that is merely slow gets company
 * after HEDGE_MS. Every model that loses is cancelled.
 */
export function firstToAnswer(
  apiKey: string,
  candidates: Candidate[],
  messages: ChatMessage[]
): Promise<{ answer: Answer | null; attempts: string[] }> {
  return new Promise((resolve) => {
    const attempts: string[] = []
    const controllers: AbortController[] = []
    /** Models that have been started and have neither answered nor failed. */
    const waiting: string[] = []
    let next = 0
    let active = 0
    let settled = false
    let hedge: ReturnType<typeof setTimeout> | undefined
    let budget: ReturnType<typeof setTimeout> | undefined

    const finish = (answer: Answer | null, keep?: AbortController) => {
      if (settled) return
      settled = true
      clearTimeout(hedge)
      clearTimeout(budget)
      controllers.forEach((controller) => {
        if (controller !== keep) controller.abort()
      })
      if (!answer) waiting.forEach((id) => attempts.push(`${id}=no-answer`))
      resolve({ answer, attempts })
    }

    const start = () => {
      if (settled || next >= candidates.length) return
      const candidate = candidates[next++]
      const controller = new AbortController()
      controllers.push(controller)
      waiting.push(candidate.id)
      active++

      clearTimeout(hedge)
      if (next < candidates.length) hedge = setTimeout(start, HEDGE_MS)

      let timedOut = false
      const stall = setTimeout(() => {
        timedOut = true
        controller.abort()
      }, ATTEMPT_TIMEOUT_MS)

      openCompletion(apiKey, candidate, messages, controller.signal)
        .then((source) =>
          source.next().then((first) => {
            if (first === null) throw upstreamError(502, 'empty reply')
            finish(
              { model: candidate.id, first, source, abort: () => controller.abort() },
              controller
            )
          })
        )
        .catch((error: UpstreamError) => {
          if (settled) return
          const status = timedOut ? 'timeout' : (error.status ?? error.name ?? 'error')
          waiting.splice(waiting.indexOf(candidate.id), 1)
          attempts.push(`${candidate.id}=${status}`)
          // The response only carries the status; the reason goes to the server log.
          console.error(`[kore] ${candidate.id} failed (${status}): ${error.message}`)
          active--
          // A bad or blocked key fails the same way on every model.
          if (status === 401 || status === 403) finish(null)
          else if (next < candidates.length) start()
          else if (active === 0) finish(null)
        })
        .then(() => clearTimeout(stall))
    }

    if (candidates.length === 0) {
      resolve({ answer: null, attempts })
      return
    }
    budget = setTimeout(() => finish(null), TOTAL_BUDGET_MS)
    start()
  })
}
