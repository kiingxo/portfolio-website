import { NextRequest, NextResponse } from 'next/server'
import { ISRAEL_CV_SYSTEM_PROMPT } from '@/app/lib/israel-cv-context'
import { firstToAnswer, type ChatMessage } from '@/app/lib/kore-stream'
import { candidateModels } from '@/app/lib/openrouter-models'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const MISSING_KEY_REPLY =
  "The AI assistant isn't configured on this deployment yet (missing OPENROUTER_API_KEY). You can still explore Israel's portfolio on this page, download his CV (PDF), or email israelsoyombo@gmail.com."

const UPSTREAM_FAIL_REPLY =
  "I couldn't reach the AI service right now. Please browse the Experience and Projects sections on this site, download Israel's CV (PDF), or email israelsoyombo@gmail.com."

/**
 * A reply is streamed as plain text while the model writes it. Anything that
 * stops a reply from starting comes back as JSON with `ok: false` instead.
 */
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

    const { answer, attempts } = await firstToAnswer(
      apiKey,
      await candidateModels(apiKey),
      messages
    )

    if (!answer) {
      return NextResponse.json({
        ok: false,
        reply: UPSTREAM_FAIL_REPLY,
        reason: 'upstream_error',
        detail: attempts.join('; ') || undefined,
      })
    }

    const encoder = new TextEncoder()
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode(answer.first))
      },
      async pull(controller) {
        try {
          const text = await answer.source.next()
          if (text === null) controller.close()
          else controller.enqueue(encoder.encode(text))
        } catch (error) {
          // The reply has already started, so it ends where the model stopped.
          console.error(`[kore] ${answer.model} stopped mid-reply:`, error)
          controller.close()
        }
      },
      cancel() {
        answer.abort()
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store, no-transform',
        'X-Accel-Buffering': 'no',
        'X-Kore-Model': answer.model,
      },
    })
  } catch {
    return NextResponse.json({
      ok: false,
      reply: UPSTREAM_FAIL_REPLY,
      reason: 'server_error',
    })
  }
}
