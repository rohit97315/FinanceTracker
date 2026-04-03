import type { Transaction } from '../types'

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value)
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso + 'T12:00:00'))
}

export function computeTotals(
  transactions: Transaction[],
  openingBalance: number,
) {
  let income = 0
  let expense = 0
  for (const t of transactions) {
    const amt =
      typeof t.amount === 'number' && Number.isFinite(t.amount)
        ? t.amount
        : parseFloat(String(t.amount ?? ''))
    if (!Number.isFinite(amt) || amt < 0) continue
    if (t.type === 'income') income += amt
    else expense += amt
  }
  return {
    income,
    expense,
    balance: openingBalance + income - expense,
  }
}

/** Last N calendar months as labels + month keys (YYYY-MM) */
export function getRecentMonthKeys(count: number): { key: string; label: string }[] {
  const out: { key: string; label: string }[] = []
  const now = new Date()
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: '2-digit',
    }).format(d)
    out.push({ key, label })
  }
  return out
}

export function buildBalanceTrend(
  transactions: Transaction[],
  openingBalance: number,
  monthCount = 6,
) {
  const months = getRecentMonthKeys(monthCount)
  if (months.length === 0) return []

  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )

  const firstKey = months[0].key
  const txAmt = (t: Transaction) => {
    const n =
      typeof t.amount === 'number' && Number.isFinite(t.amount)
        ? t.amount
        : parseFloat(String(t.amount ?? ''))
    return Number.isFinite(n) && n >= 0 ? n : 0
  }

  let running = openingBalance
  for (const t of sorted) {
    const m = t.date.slice(0, 7)
    if (m < firstKey) {
      const a = txAmt(t)
      running += t.type === 'income' ? a : -a
    }
  }

  const points = months.map(({ key, label }) => {
    for (const t of sorted) {
      const m = t.date.slice(0, 7)
      if (m === key) {
        const a = txAmt(t)
        running += t.type === 'income' ? a : -a
      }
    }
    return { month: label, balance: running, key }
  })

  return points
}

export function spendingByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    const amt =
      typeof t.amount === 'number' && Number.isFinite(t.amount)
        ? t.amount
        : parseFloat(String(t.amount ?? ''))
    if (!Number.isFinite(amt) || amt < 0) continue
    map.set(t.category, (map.get(t.category) ?? 0) + amt)
  }
  return [...map.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

const COLORS = [
  '#059669',
  '#0d9488',
  '#0891b2',
  '#2563eb',
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#ca8a04',
]

export function categoryColor(index: number): string {
  return COLORS[index % COLORS.length]
}
