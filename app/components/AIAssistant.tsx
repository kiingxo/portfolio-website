'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, X } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'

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

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [offline, setOffline] = useState(false)
  const [messages, setMessages] = useState<UiMessage[]>([])

  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const statusLabel = offline ? 'Offline' : loading ? 'Thinking' : 'Online'
  const orbState = offline ? 'shaping' : loading ? 'solving' : 'listening'

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages, loading, isOpen])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 250)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  async function send(raw: string) {
    const text = raw.trim()
    if (!text || loading) return

    const userMessage: UiMessage = { id: newId(), role: 'user', content: text }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setOffline(false)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      const data = await res.json().catch(() => null)
      const reply =
        typeof data?.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : "I couldn't answer just now. Please download Israel's CV or email israelsoyombo@gmail.com."

      setMessages((prev) => [...prev, { id: newId(), role: 'assistant', content: reply }])
      if (data?.ok === false && data?.reason === 'upstream_error') {
        setOffline(true)
      }
    } catch {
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
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsOpen(true)}
            type="button"
            aria-label={`Ask ${ASSISTANT_NAME} (${statusLabel})`}
            className="group fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-[calc(1.5rem+env(safe-area-inset-right))] z-[200] flex items-center gap-3 border border-white/15 bg-terminal-bg/95 px-4 py-3 shadow-lg shadow-black/40 backdrop-blur-xl transition-colors hover:border-terminal-accent/60"
          >
            <ThinkingOrb
              state={offline ? 'shaping' : 'listening'}
              size={20}
              theme="dark"
              aria-hidden
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-terminal-secondary transition-colors group-hover:text-terminal-text">
              Ask {ASSISTANT_NAME}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="kore-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[190] bg-black/40 md:hidden"
              onPointerDown={() => setIsOpen(false)}
              aria-hidden
            />

            <motion.div
              key="kore-panel"
              id="ai-assistant-panel"
              role="dialog"
              aria-label={`Chat with ${ASSISTANT_NAME}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(0.75rem+env(safe-area-inset-right))] z-[200] flex w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden border border-white/15 bg-terminal-bg/95 shadow-2xl shadow-black/60 backdrop-blur-xl sm:bottom-6 sm:right-6"
              style={{ height: 'min(560px, calc(100dvh - 5rem))' }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-3">
                  <ThinkingOrb
                    state={orbState}
                    size={20}
                    theme="dark"
                    aria-hidden
                  />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terminal-text">
                      {ASSISTANT_NAME}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-terminal-secondary/80">
                      {statusLabel} · Portfolio AI
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="-m-1.5 p-1.5 text-terminal-secondary transition-colors hover:text-terminal-text"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                ref={scrollRef}
                className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-6"
              >
                {messages.length === 0 && !loading && !offline ? (
                  <div>
                    <p className="text-sm leading-relaxed text-terminal-secondary">
                      Ask about Israel&apos;s experience, projects, skills, education, or how to get
                      in touch. Answers stay grounded in verified CV facts.
                    </p>
                    <div className="mt-5 space-y-2">
                      {STARTER_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => void send(question)}
                          className="block w-full border border-white/10 px-3.5 py-2.5 text-left text-[13px] text-terminal-secondary transition-colors hover:border-terminal-accent/50 hover:text-terminal-text"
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
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <p
                            className={`mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] ${
                              isUser ? 'text-terminal-secondary/70' : 'text-terminal-accent/80'
                            }`}
                          >
                            {isUser ? 'You' : ASSISTANT_NAME}
                          </p>
                          <div
                            className={
                              isUser
                                ? 'border-l border-white/15 pl-3.5'
                                : 'border-l border-terminal-accent/40 pl-3.5'
                            }
                          >
                            <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-terminal-text/90 [overflow-wrap:anywhere]">
                              {message.content}
                            </p>
                          </div>
                        </motion.div>
                      )
                    })}

                    {loading && (
                      <div>
                        <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-terminal-accent/80">
                          {ASSISTANT_NAME}
                        </p>
                        <div className="border-l border-terminal-accent/40 py-1 pl-3.5">
                          <ThinkingOrb
                            state="solving"
                            size={64}
                            theme="dark"
                            aria-label={`${ASSISTANT_NAME} is thinking`}
                          />
                        </div>
                      </div>
                    )}

                    {offline && !loading && (
                      <div>
                        <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-red-400/80">
                          System
                        </p>
                        <div className="border-l border-red-900/60 pl-3.5">
                          <p className="text-[13px] leading-relaxed text-terminal-secondary">
                            Connection hiccup — try again, or download the CV / email
                            israelsoyombo@gmail.com.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <form
                onSubmit={onSubmit}
                className="flex shrink-0 items-center gap-3 border-t border-white/10 px-5 py-4"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Ask ${ASSISTANT_NAME} anything`}
                  disabled={loading}
                  className="min-w-0 flex-1 bg-transparent text-[16px] text-terminal-text placeholder:text-terminal-secondary/50 focus:outline-none disabled:opacity-40 sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-terminal-secondary transition-colors hover:border-terminal-accent/60 hover:text-terminal-text disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
