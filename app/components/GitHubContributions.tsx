'use client'

import { useEffect, useMemo, useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'

type ContributionDay = {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

type ContributionsPayload = {
  ok: boolean
  username: string
  profileUrl: string
  totalLastYear?: number
  from?: string
  to?: string
  days?: ContributionDay[]
  error?: string
}

const LEVEL_COLORS = [
  'bg-white/5 border-white/10',
  'bg-terminal-accent/25 border-terminal-accent/20',
  'bg-terminal-accent/45 border-terminal-accent/35',
  'bg-terminal-accent/70 border-terminal-accent/50',
  'bg-terminal-accent border-terminal-accent/80',
]

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatCount(n: number): string {
  return n.toLocaleString('en-US')
}

export default function GitHubContributions() {
  const [data, setData] = useState<ContributionsPayload | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch('/api/github-contributions')
        const json = (await res.json()) as ContributionsPayload
        if (!cancelled) setData(json)
      } catch {
        if (!cancelled) {
          setData({
            ok: false,
            username: 'kiingxo',
            profileUrl: 'https://github.com/kiingxo',
            error: 'Could not load contribution graph',
          })
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const weeks = useMemo(() => {
    if (!data?.ok || !data.days?.length) return []
    const columns: ContributionDay[][] = []
    for (let i = 0; i < data.days.length; i += 7) {
      columns.push(data.days.slice(i, i + 7))
    }
    return columns
  }, [data])

  const monthLabels = useMemo(() => {
    if (!weeks.length) return []
    const labels: { index: number; label: string }[] = []
    let lastMonth = -1
    let lastLabelIndex = -99
    // Week column is 11px cell + 3px gap = 14px; keep labels ≥3 columns apart so they don't collide.
    const minColumnGap = 3
    weeks.forEach((week, index) => {
      const firstDay = week[0]
      if (!firstDay) return
      const month = Number(firstDay.date.slice(5, 7)) - 1
      if (month !== lastMonth) {
        if (index - lastLabelIndex >= minColumnGap || labels.length === 0) {
          labels.push({ index, label: MONTH_LABELS[month] })
          lastLabelIndex = index
        }
        lastMonth = month
      }
    })
    return labels
  }, [weeks])

  return (
    <div className="surface-panel p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Github className="w-4 h-4 text-terminal-accent" />
          <div>
            <h3 className="text-terminal-accent font-semibold text-sm sm:text-base">
              GitHub activity
            </h3>
            <p className="text-terminal-secondary text-xs sm:text-sm">
              {loading
                ? 'Loading contribution graph…'
                : data?.ok
                  ? `${formatCount(data.totalLastYear || 0)} contributions in the last year`
                  : 'Live graph unavailable — profile still linked below'}
            </p>
          </div>
        </div>
        <a
          href="https://github.com/kiingxo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs sm:text-sm text-terminal-text hover:border-terminal-accent/40 hover:text-terminal-accent transition-colors"
        >
          github.com/kiingxo
          <ExternalLink size={14} />
        </a>
      </div>

      {loading ? (
        <div className="h-[96px] rounded-xl border border-white/10 bg-black/20 animate-pulse" />
      ) : data?.ok && weeks.length > 0 ? (
        <div className="overflow-x-auto -mx-1 px-1">
          <div className="min-w-[640px]">
            <div className="relative h-4 mb-1 ml-6">
              {monthLabels.map(({ index, label }) => (
                <span
                  key={`${label}-${index}`}
                  className="absolute text-[10px] leading-none text-terminal-secondary whitespace-nowrap"
                  style={{ left: `${index * 14}px` }}
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="flex gap-[3px]">
              <div className="flex flex-col justify-between pr-1 py-[1px] text-[9px] text-terminal-secondary h-[84px]">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div className="flex gap-[3px]">
                {weeks.map((week) => (
                  <div key={week[0]?.date} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                        className={`h-[11px] w-[11px] rounded-[2px] border ${LEVEL_COLORS[day.level] || LEVEL_COLORS[0]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-terminal-secondary">
              <span>Less</span>
              {LEVEL_COLORS.map((color, level) => (
                <span
                  key={color}
                  className={`h-[11px] w-[11px] rounded-[2px] border ${color}`}
                  title={`Level ${level}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-white/15 bg-black/20 p-4 text-xs sm:text-sm text-terminal-secondary">
          Couldn&apos;t load the live contribution heatmap right now. Visit{' '}
          <a
            href="https://github.com/kiingxo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-terminal-accent hover:underline"
          >
            github.com/kiingxo
          </a>{' '}
          to see activity.
        </div>
      )}
    </div>
  )
}
