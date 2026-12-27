import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const USERNAME = 'kiingxo'
const UPSTREAM = `https://github-contributions-api.jogruber.de/v4/${USERNAME}`

type ContributionDay = {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

type UpstreamResponse = {
  total: Record<string, number>
  contributions: ContributionDay[]
}

function startOfWeekSunday(date: Date): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
  d.setUTCDate(d.getUTCDate() - d.getUTCDay())
  return d
}

export async function GET() {
  try {
    const res = await fetch(UPSTREAM, {
      next: { revalidate: 3600 },
      headers: { Accept: 'application/json' },
    })

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          username: USERNAME,
          profileUrl: `https://github.com/${USERNAME}`,
          error: `Upstream returned ${res.status}`,
        },
        { status: 200 }
      )
    }

    const data = (await res.json()) as UpstreamResponse
    const byDate = new Map(
      (data.contributions || []).map((day) => [day.date, day] as const)
    )

    const today = new Date()
    const end = startOfWeekSunday(today)
    end.setUTCDate(end.getUTCDate() + 6)

    // 53 weeks ending this week (GitHub-style grid)
    const weeks = 53
    const start = new Date(end)
    start.setUTCDate(start.getUTCDate() - (weeks * 7 - 1))

    const days: ContributionDay[] = []
    const cursor = new Date(start)
    while (cursor <= end) {
      const key = cursor.toISOString().slice(0, 10)
      const existing = byDate.get(key)
      days.push(
        existing || {
          date: key,
          count: 0,
          level: 0,
        }
      )
      cursor.setUTCDate(cursor.getUTCDate() + 1)
    }

    const lastYearStart = new Date(today)
    lastYearStart.setUTCDate(lastYearStart.getUTCDate() - 364)
    const lastYearStartKey = lastYearStart.toISOString().slice(0, 10)
    const todayKey = today.toISOString().slice(0, 10)

    const totalLastYear = (data.contributions || [])
      .filter((day) => day.date >= lastYearStartKey && day.date <= todayKey)
      .reduce((sum, day) => sum + (day.count || 0), 0)

    return NextResponse.json({
      ok: true,
      username: USERNAME,
      profileUrl: `https://github.com/${USERNAME}`,
      totalLastYear,
      from: days[0]?.date,
      to: days[days.length - 1]?.date,
      days,
    })
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        username: USERNAME,
        profileUrl: `https://github.com/${USERNAME}`,
        error: error instanceof Error ? error.message : 'Failed to load contributions',
      },
      { status: 200 }
    )
  }
}
