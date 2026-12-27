import { NextRequest, NextResponse } from 'next/server'
import { ISRAEL_CV_SYSTEM_PROMPT } from '@/app/lib/israel-cv-context'
import { candidateModels } from '@/app/lib/openrouter-models'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

/** One slow model must not use up the whole request. */
const ATTEMPT_TIMEOUT_MS = 25_000
/** No new model is tried once this much time has gone. */
const TOTAL_BUDGET_MS = 45_000

type ChatMessage = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const MISSING_KEY_REPLY =
  "The AI assistant isn't configured on this deployment yet (missing OPENROUTER_API_KEY). You can still explore Israel's portfolio on this page, download his CV (PDF), or email israelsoyombo@gmail.com."

const UPSTREAM_FAIL_REPLY =
  "I couldn't reach the AI service right now. Please browse the Experience and Projects sections on this site, download Israel's CV (PDF), or email israelsoyombo@gmail.com."

async function callOpenRouter(
  apiKey: string,
  model: string,
  messages: ChatMessage[]
): Promise<{ ok: true; content: string; model: string } | { ok: false; status: number; body: string }> {
  const res = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://kiingxoportfolio.vercel.app',
      'X-Title': 'Israel Soyombo Portfolio',
    },
    signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.3,
      // Many free models reason before they answer, and that reasoning counts
      // against max_tokens. Keep it light and leave room for the reply itself.
      max_tokens: 2000,
      reasoning: { effort: 'low', exclude: true },
    }),
  })

  const bodyText = await res.text()
  if (!res.ok) {
    return { ok: false, status: res.status, body: bodyText }
  }

  let parsed: {
    choices?: Array<{ message?: { content?: string } }>
  }
  try {
    parsed = JSON.parse(bodyText)
  } catch {
    return { ok: false, status: 502, body: 'Invalid JSON from OpenRouter' }
  }

  const content = parsed.choices?.[0]?.message?.content?.trim()
  if (!content) {
    return { ok: false, status: 502, body: 'Empty model response' }
  }

  return { ok: true, content, model }
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json({
        ok: false,
        reply: MISSING_KEY_REPLY,
        reason: 'missing_api_key',
      })
    }

    const body = await req.json().catch(() => null)
    const incoming = Array.isArray(body?.messages) ? (body.messages as ChatMessage[]) : []
    const cleaned = incoming
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 4000) }))

    if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
      return NextResponse.json(
        { ok: false, reply: 'Please send a user message.', reason: 'bad_request' },
        { status: 400 }
      )
    }

    const messages: ChatMessage[] = [
      { role: 'system', content: ISRAEL_CV_SYSTEM_PROMPT },
      ...cleaned,
    ]

    const startedAt = Date.now()
    const attempts: string[] = []
    for (const model of await candidateModels(apiKey)) {
      if (Date.now() - startedAt > TOTAL_BUDGET_MS) break
      try {
        const result = await callOpenRouter(apiKey, model, messages)
        if (result.ok) {
          return NextResponse.json({
            ok: true,
            reply: result.content,
            model: result.model,
          })
        }

        attempts.push(`${model}=${result.status}`)
        // The response only carries status codes; the reason goes to the server log.
        console.error(`[kore] ${model} failed with ${result.status}: ${result.body.slice(0, 300)}`)
        // A bad or blocked key fails the same way on every model.
        if (result.status === 401 || result.status === 403) break
      } catch (err) {
        const reason = err instanceof Error ? err.name : 'fetch_failed'
        attempts.push(`${model}=${reason}`)
        console.error(`[kore] ${model} threw ${reason}`)
      }
    }

    return NextResponse.json({
      ok: false,
      reply: UPSTREAM_FAIL_REPLY,
      reason: 'upstream_error',
      detail: attempts.join('; ') || undefined,
    })
  } catch {
    return NextResponse.json({
      ok: false,
      reply: UPSTREAM_FAIL_REPLY,
      reason: 'server_error',
    })
  }
}
