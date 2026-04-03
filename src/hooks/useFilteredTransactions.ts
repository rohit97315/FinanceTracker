import { useMemo } from 'react'
import { formatCurrency } from '../lib/finance'
import { useFinanceStore } from '../store/useFinanceStore'
import type { Transaction } from '../types'

function normalizeSearchToken(s: string): string {
  return s.toLowerCase().replace(/[$,\s]/g, '')
}

/** Match persisted-store normalization so rows are not hidden when amount is numeric but not typeof number. */
function coerceAmount(raw: unknown): number | null {
  const n =
    typeof raw === 'number' && Number.isFinite(raw)
      ? raw
      : parseFloat(String(raw ?? ''))
  if (!Number.isFinite(n) || n < 0) return null
  return n
}

export function useFilteredTransactions(): Transaction[] {
  const transactions = useFinanceStore((s) => s.transactions)
  const filters = useFinanceStore((s) => s.filters)
  const sortField = useFinanceStore((s) => s.sortField)
  const sortDir = useFinanceStore((s) => s.sortDir)

  return useMemo(() => {
    const listSource = Array.isArray(transactions) ? transactions : []
    const typeFilter = filters?.typeFilter ?? 'all'
    const categoryFilter = filters?.category ?? 'all'
    const searchRaw = typeof filters?.search === 'string' ? filters.search : ''

    let list = listSource.filter((t) => {
      if (!t) return false
      const amount = coerceAmount(t.amount)
      if (amount === null) return false
      if (typeFilter !== 'all' && t.type !== typeFilter) return false
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false
      const trimmed = searchRaw.trim()
      if (trimmed) {
        const q = normalizeSearchToken(trimmed)
        const hay = normalizeSearchToken(
          `${t.description} ${t.category} ${amount} ${t.type} ${formatCurrency(amount)}`,
        )
        if (!hay.includes(q)) return false
      }
      return true
    })

    list = [...list].sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1
      if (sortField === 'date') {
        return (
          mul *
          (new Date(a.date).getTime() - new Date(b.date).getTime())
        )
      }
      const na = coerceAmount(a.amount) ?? 0
      const nb = coerceAmount(b.amount) ?? 0
      return mul * (na - nb)
    })

    return list
  }, [transactions, filters, sortField, sortDir])
}
