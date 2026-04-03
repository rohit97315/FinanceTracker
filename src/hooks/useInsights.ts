import { useMemo } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import { spendingByCategory } from '../lib/finance'

export function useInsights() {
  const transactions = useFinanceStore((s) => s.transactions)

  return useMemo(() => {
    const spend = spendingByCategory(transactions)
    const top = spend[0]

    const byMonth = (ym: string) => {
      let inc = 0
      let exp = 0
      for (const t of transactions) {
        if (!t.date.startsWith(ym)) continue
        const amt =
          typeof t.amount === 'number' && Number.isFinite(t.amount)
            ? t.amount
            : parseFloat(String(t.amount ?? ''))
        if (!Number.isFinite(amt) || amt < 0) continue
        if (t.type === 'income') inc += amt
        else exp += amt
      }
      return { income: inc, expense: exp, net: inc - exp }
    }

    const now = new Date()
    const curKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    const prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const prevKey = `${prevD.getFullYear()}-${String(prevD.getMonth() + 1).padStart(2, '0')}`

    const current = byMonth(curKey)
    const previous = byMonth(prevKey)

    const expenseDelta =
      previous.expense === 0
        ? null
        : ((current.expense - previous.expense) / previous.expense) * 100

    return {
      highestCategory: top
        ? { name: top.name, amount: top.value }
        : null,
      monthComparison: {
        currentLabel: new Intl.DateTimeFormat('en-US', {
          month: 'long',
          year: 'numeric',
        }).format(now),
        previousLabel: new Intl.DateTimeFormat('en-US', {
          month: 'long',
          year: 'numeric',
        }).format(prevD),
        currentExpense: current.expense,
        previousExpense: previous.expense,
        expenseDeltaPercent: expenseDelta,
      },
      savingsRate:
        current.income > 0
          ? ((current.income - current.expense) / current.income) * 100
          : null,
    }
  }, [transactions])
}
