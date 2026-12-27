'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SITE } from '../lib/site'

type ContributionDay = {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

type ContributionsPayload = {
  ok: boolean
  totalLastYear?: number
  days?: ContributionDay[]
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const HEAT = ['--heat-0', '--heat-1', '--heat-2', '--heat-3', '--heat-4'].map((v) => `var(${v})`)

const GAP = 3
/** Target column pitch (cell + gap). Columns are fluid, so cells land near 11–12px. */
const PITCH = 14.5
const MAX_WEEKS = 53
const MIN_WEEKS = 12

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function GitHubContributions() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [cols, setCols] = useState(0)
  const [data, setData] = useState<ContributionsPayload | null>(null)

  // Show as many of the most recent weeks as fit. Nothing scrolls, and today is always in view.
  useIsoLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const measure = () => {
      const fit = Math.floor((el.clientWidth + GAP) / PITCH)
      setCols(Math.max(MIN_WEEKS, Math.min(MAX_WEEKS, fit)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/github-contributions')
      .then((res) => res.json())
      .then((json: ContributionsPayload) => {
        if (!cancelled) setData(json)
      })
      .catch(() => {
        if (!cancelled) setData({ ok: false })
      })
    return () => {
      cancelled = true
    }
  }, [])

  const weeks = useMemo(() => {
    if (!data?.ok || !data.days?.length || !cols) return []
    const all: ContributionDay[][] = []
    for (let i = 0; i < data.days.length; i += 7) all.push(data.days.slice(i, i + 7))
    return all.slice(-cols)
  }, [data, cols])

  const monthLabels = useMemo(() => {
    const labels: { column: number; label: string }[] = []
    let lastMonth = -1
    let lastColumn = -99
    weeks.forEach((week, index) => {
      const month = Number(week[0]?.date.slice(5, 7)) - 1
      if (month === lastMonth) return
      lastMonth = month
      // Skip a label that would collide with the previous one or run off the right edge.
      if (index - lastColumn < 3 || index > weeks.length - 2) return
      // The first column only gets a label when its month has room to breathe.
      if (index === 0 && Number(weeks[1]?.[0]?.date.slice(5, 7)) - 1 !== month) return
      labels.push({ column: index + 1, label: MONTHS[month] })
      lastColumn = index
    })
    return labels
  }, [weeks])

  const today = new Date().toISOString().slice(0, 10)
  const loading = data === null
  const failed = data !== null && !data.ok
  const total = data?.totalLastYear ?? 0
  const gridColumns = { gridTemplateColumns: `repeat(${cols || 1}, minmax(0, 1fr))` }

  return (
    <section aria-labelledby="activity-title" className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="activity-title" className="text-[15px] font-semibold">
          GitHub activity
        </h2>
        <p className="font-mono text-[11px] text-muted sm:text-xs">
          {!loading && !failed && (
            <>
              <span className="tabular-nums">{total.toLocaleString('en-US')}</span> contributions in
              the last year ·{' '}
            </>
          )}
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-accent hover:underline"
          >
            @{SITE.githubHandle}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </p>
      </div>

      <div ref={wrapRef}>
        {failed ? (
          <p className="border-y border-line py-6 text-sm text-muted">
            The activity graph could not load. It is on GitHub at{' '}
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="link">
              github.com/{SITE.githubHandle}
            </a>
            .
          </p>
        ) : weeks.length === 0 ? (
          <div className="h-[119px] animate-pulse rounded bg-ink/[0.05]" aria-hidden="true" />
        ) : (
          <div className="flex flex-col gap-1.5">
            <div
              aria-hidden="true"
              className="grid h-3.5 font-mono text-[10px] leading-none text-muted"
              style={{ ...gridColumns, columnGap: GAP }}
            >
              {monthLabels.map(({ column, label }) => (
                <span
                  key={`${label}-${column}`}
                  className="min-w-0 whitespace-nowrap"
                  style={{ gridColumnStart: column, gridRowStart: 1 }}
                >
                  {label}
                </span>
              ))}
            </div>

            <div
              role="img"
              aria-label={`Contribution heatmap for the last ${weeks.length} weeks, ending today. ${total.toLocaleString('en-US')} contributions in the last year.`}
              className="grid grid-flow-col grid-rows-7"
              style={{ ...gridColumns, gap: GAP }}
            >
              {weeks.map((week) =>
                week.map((day) => (
                  <span
                    key={day.date}
                    title={
                      day.date > today
                        ? undefined
                        : `${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`
                    }
                    className="aspect-square w-full rounded-sm"
                    style={{
                      background: HEAT[day.level] ?? HEAT[0],
                      visibility: day.date > today ? 'hidden' : undefined,
                    }}
                  />
                )),
              )}
            </div>
          </div>
        )}
      </div>

      {!failed && weeks.length > 0 && (
        <div
          aria-hidden="true"
          className="flex items-center justify-end gap-1 font-mono text-[10px] text-muted"
        >
          <span className="mr-1">Less</span>
          {HEAT.map((color) => (
            <span key={color} className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
          ))}
          <span className="ml-1">More</span>
        </div>
      )}
    </section>
  )
}
