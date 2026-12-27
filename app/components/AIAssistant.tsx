'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, X } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import ChatText from './ChatText'

type ChatRole = 'user' | 'assistant'

type UiMessage = {
  id: string
  role: ChatRole
  content: string
}

const ASSISTANT_NAME = 'KORE'

const STARTER_QUESTIONS = [
  'What has Israel built with AI?',
  'Tell me about CivisHealth & FPG',
  "What's his tech stack?",
  'How can I contact him?',
]

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

interface AIAssistantProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function AIAssistant({ open, onOpenChange }: AIAssistantProps) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [offline, setOffline] = useState(false)
  const [messages, setMessages] = useState<UiMessage[]>([])

  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  /** Waiting for the first words, as opposed to a reply that is already arriving. */
  const waiting = loading && messages[messages.length - 1]?.role !== 'assistant'
  const statusLabel = offline ? 'Offline' : waiting ? 'Thinking' : loading ? 'Replying' : 'Online'
  const orbState = offline ? 'shaping' : loading ? 'solving' : 'listening'

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages, loading, open])

  useEffect(() => {
    if (!open) return
    // Focus on desktop only: on a phone it would throw the keyboard over the sheet.
    const focus = window.matchMedia('(min-width: 1024px)').matches
      ? window.setTimeout(() => inputRef.current?.focus(), 250)
      : 0
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focus)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onOpenChange])

  async function send(raw: string) {
    const text = raw.trim()
    if (!text || loading) return

    const userMessage: UiMessage = { id: newId(), role: 'user', content: text }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setOffline(false)

    let streamed = ''
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      // A reply arrives as a text stream; a failure to start one arrives as JSON.
      const streaming = (res.headers.get('content-type') ?? '').indexOf('text/plain') === 0
      if (res.ok && res.body && streaming) {
        const id = newId()
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          streamed += decoder.decode(value, { stream: true })
          const content = streamed
          setMessages((prev) =>
            prev.some((m) => m.id === id)
              ? prev.map((m) => (m.id === id ? { ...m, content } : m))
              : [...prev, { id, role: 'assistant', content }]
          )
        }
        if (streamed.trim()) return
      }

      const data = streaming ? null : await res.json().catch(() => null)
      const reply =
        typeof data?.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : "I couldn't answer just now. Please download Israel's CV or email israelsoyombo@gmail.com."

      setMessages((prev) => [...prev, { id: newId(), role: 'assistant', content: reply }])
      if (data?.ok === false && data?.reason === 'upstream_error') {
        setOffline(true)
      }
    } catch {
      // A reply that was cut off part-way stays as it is.
      if (streamed.trim()) return
      setOffline(true)
      setMessages((prev) => [
        ...prev,
        {
          id: newId(),
          role: 'assistant',
          content:
            "That reply didn't go through. Browse this portfolio, download the CV (PDF), or email israelsoyombo@gmail.com.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void send(input)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="kore-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[45] bg-black/45 lg:hidden"
              onPointerDown={() => onOpenChange(false)}
              aria-hidden="true"
            />

            <motion.div
              key="kore-panel"
              id="ai-assistant-panel"
              role="dialog"
              aria-label={`Chat with ${ASSISTANT_NAME}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 flex h-[min(86dvh,640px)] flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-[0_-10px_40px_rgb(0_0_0/0.25)] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:h-[min(560px,calc(100dvh-3rem))] lg:w-[400px] lg:rounded-xl lg:shadow-[0_20px_60px_rgb(0_0_0/0.22)]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
                <div className="flex items-center gap-3">
                  <ThinkingOrb state={orbState} size={20} aria-hidden />
                  <div>
                    <p className="text-sm font-semibold leading-tight">{ASSISTANT_NAME}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      Portfolio assistant · {statusLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
                  aria-label="Close chat"
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>

              <div ref={scrollRef} className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5">
                {messages.length === 0 && !loading && !offline ? (
                  <div>
                    <p className="text-[15px] leading-relaxed text-muted">
                      Ask about Israel&apos;s experience, projects, skills or how to reach him.
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      {STARTER_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => void send(question)}
                          className="rounded-md border border-line px-3.5 py-3 text-left text-sm transition-colors hover:border-accent hover:text-accent"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {messages.map((message) => {
                      const isUser = message.role === 'user'
                      return (
                        <div key={message.id}>
                          <p
                            className={`mb-1 font-mono text-[11px] ${
                              isUser ? 'text-muted' : 'text-accent'
                            }`}
                          >
                            {isUser ? 'You' : ASSISTANT_NAME}
                          </p>
                          {isUser ? (
                            <p className="whitespace-pre-wrap text-[15px] leading-relaxed [overflow-wrap:anywhere]">
                              {message.content}
                            </p>
                          ) : (
                            <ChatText text={message.content} />
                          )}
                        </div>
                      )
                    })}

                    {waiting && (
                      <div>
                        <p className="mb-1 font-mono text-[11px] text-accent">{ASSISTANT_NAME}</p>
                        <ThinkingOrb
                          state="solving"
                          size={64}
                          aria-label={`${ASSISTANT_NAME} is thinking`}
                        />
                      </div>
                    )}

                    {offline && !loading && (
                      <p className="border-l-2 border-line pl-3 text-sm leading-relaxed text-muted">
                        The assistant is unreachable right now. Try again, or email
                        israelsoyombo@gmail.com.
                      </p>
                    )}
                  </>
                )}
              </div>

              <form
                onSubmit={onSubmit}
                className="flex shrink-0 items-center gap-2 border-t border-line px-4 transition-colors focus-within:border-accent pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 lg:pb-3"
              >
                <label htmlFor="kore-input" className="sr-only">
                  Message {ASSISTANT_NAME}
                </label>
                <input
                  id="kore-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Ask ${ASSISTANT_NAME} anything`}
                  disabled={loading}
                  autoComplete="off"
                  className="h-11 min-w-0 flex-1 bg-transparent px-1 text-base placeholder:text-muted/70 focus:outline-none disabled:opacity-40 lg:text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
