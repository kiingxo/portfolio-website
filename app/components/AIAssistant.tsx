'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { Bot, Loader2, MessageCircle, Send, X } from 'lucide-react'

type ChatRole = 'user' | 'assistant'

type UiMessage = {
  id: string
  role: ChatRole
  content: string
}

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
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hi — I'm Israel's portfolio assistant. Ask about his experience, projects, skills, education, or how to get in touch. I stick to verified CV facts only.",
    },
  ])
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open, loading])

  async function sendMessage(raw: string) {
    const text = raw.trim()
    if (!text || loading) return

    const userMessage: UiMessage = { id: newId(), role: 'user', content: text }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      const data = await res.json().catch(() => null)
      const reply =
        typeof data?.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : "I couldn't answer just now. Please download Israel's CV or email israelsoyombo@gmail.com."

      setMessages((prev) => [
        ...prev,
        { id: newId(), role: 'assistant', content: reply },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: newId(),
          role: 'assistant',
          content:
            "Network error talking to the assistant. Browse this portfolio, download the CV (PDF), or email israelsoyombo@gmail.com.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void sendMessage(input)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-[70] inline-flex items-center gap-2 rounded-2xl border border-terminal-accent/40 bg-terminal-accent/15 px-4 py-3 text-sm font-medium text-terminal-accent shadow-2xl shadow-black/40 backdrop-blur-xl hover:bg-terminal-accent/25 transition-colors"
        aria-expanded={open}
        aria-controls="ai-assistant-panel"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        {open ? 'Close assistant' : 'Ask AI about Israel'}
      </button>

      {open ? (
        <div
          id="ai-assistant-panel"
          className="fixed bottom-20 right-4 z-[70] flex h-[min(560px,70vh)] w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-terminal-surface/95 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-terminal-accent" />
              <div>
                <p className="text-sm font-semibold text-terminal-accent">AI Assistant</p>
                <p className="text-[11px] text-terminal-secondary">
                  Grounded in verified CV facts · OpenRouter free models
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-terminal-secondary hover:bg-white/5 hover:text-terminal-text"
              aria-label="Close AI assistant"
            >
              <X size={16} />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-xs sm:text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'ml-auto bg-terminal-accent/20 text-terminal-text border border-terminal-accent/30'
                    : 'mr-auto bg-white/5 text-terminal-text border border-white/10'
                }`}
              >
                {message.content}
              </div>
            ))}
            {loading ? (
              <div className="mr-auto inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-terminal-secondary">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Thinking…
              </div>
            ) : null}
          </div>

          <div className="border-t border-white/10 px-3 pt-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {STARTER_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(question)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-terminal-secondary hover:border-terminal-accent/40 hover:text-terminal-accent disabled:opacity-50 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="flex items-end gap-2 pb-3">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={2}
                placeholder="Ask about experience, projects, skills…"
                className="min-h-[44px] flex-1 resize-none rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs sm:text-sm text-terminal-text placeholder:text-terminal-secondary/70 focus:border-terminal-accent/40 focus:outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-terminal-accent/40 bg-terminal-accent/15 text-terminal-accent hover:bg-terminal-accent/25 disabled:opacity-40 transition-colors"
                aria-label="Send message"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send size={16} />}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  )
}
