import { NextRequest, NextResponse } from 'next/server'
import { ISRAEL_CV_SYSTEM_PROMPT } from '@/app/lib/israel-cv-context'

export const dynamic = 'force-dynamic'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

/** Prefer openrouter/free, then current free instruct models. */
const FREE_MODELS = [
  'openrouter/free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemma-3-27b-it:free',
  'mistralai/mistral-small-3.1-24b-instruct:free',
] as const

type ChatMessage = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const MISSING_KEY_REPLY =
  "The AI assistant isn't configured on this deployment yet (missing OPENROUTER_API_KEY). You can still explore Israel's portfolio on this page, download his CV (PDF), or email israelsoyombo@gmail.com."

const UPSTREAM_FAIL_REPLY =
  "I couldn't reach the AI service right now. Please browse the Experience and Projects sections on this site, download Israel's CV (PDF), or email israelsoyombo@gmail.com."

function isRateLimited(status: number, bodyText: string): boolean {
  if (status === 429) return true
  const lower = bodyText.toLowerCase()
  return (
    lower.includes('rate') ||
    lower.includes('quota') ||
    lower.includes('capacity') ||
    lower.includes('temporarily') ||
    lower.includes('overloaded')
  )
}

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
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.3,
      max_tokens: 700,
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

    let lastError = ''
    for (const model of FREE_MODELS) {
      try {
        const result = await callOpenRouter(apiKey, model, messages)
        if (result.ok) {
          return NextResponse.json({
            ok: true,
            reply: result.content,
            model: result.model,
          })
        }

        lastError = `model=${model} status=${result.status}`
        // Try next free model on rate limits / temporary capacity issues.
        if (isRateLimited(result.status, result.body) || result.status >= 500) {
          continue
        }
        // Auth / bad request — don't keep retrying other models needlessly for 401/403.
        if (result.status === 401 || result.status === 403) {
          break
        }
      } catch (err) {
        lastError = err instanceof Error ? err.message : 'fetch_failed'
        continue
      }
    }

    return NextResponse.json({
      ok: false,
      reply: UPSTREAM_FAIL_REPLY,
      reason: 'upstream_error',
      detail: lastError || undefined,
    })
  } catch {
    return NextResponse.json({
      ok: false,
      reply: UPSTREAM_FAIL_REPLY,
      reason: 'server_error',
    })
  }
}
