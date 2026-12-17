// The pay periods that come with Socks: #22 of 2026 to #4 of 2027, two weeks each.
const FIRST = new Date(2026, 11, 13)
const COUNT = 9
const DAY = 86_400_000

export interface Period {
  number: number
  start: Date
  end: Date
}

/** The shipped pay period that has today in it, or null outside them. */
export function currentPeriod(today = new Date()): Period | null {
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const index = Math.floor(Math.round((midnight.getTime() - FIRST.getTime()) / DAY) / 14)
  if (index < 0 || index >= COUNT) return null
  const start = new Date(FIRST.getFullYear(), FIRST.getMonth(), FIRST.getDate() + index * 14)
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 13)
  return { number: ((21 + index) % 26) + 1, start, end }
}

export const shortDate = (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
