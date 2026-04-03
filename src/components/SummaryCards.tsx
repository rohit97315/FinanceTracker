import { ArrowDownLeft, ArrowUpRight, Landmark } from 'lucide-react'
import { useMemo } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import { computeTotals, formatCurrency } from '../lib/finance'

export function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions)
  const openingBalance = useFinanceStore((s) => s.openingBalance)

  const { income, expense, balance } = useMemo(
    () => computeTotals(transactions, openingBalance),
    [transactions, openingBalance],
  )

  const cards = [
    {
      title: 'Total balance',
      value: formatCurrency(balance),
      hint: 'Opening + income − expenses',
      icon: Landmark,
      accent: 'from-emerald-500 to-teal-600',
      iconBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    },
    {
      title: 'Income',
      value: formatCurrency(income),
      hint: 'All credited amounts',
      icon: ArrowDownLeft,
      accent: 'from-sky-500 to-blue-600',
      iconBg: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
    },
    {
      title: 'Expenses',
      value: formatCurrency(expense),
      hint: 'All debited amounts',
      icon: ArrowUpRight,
      accent: 'from-rose-500 to-orange-500',
      iconBg: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
    },
  ]

  return (
    <section aria-labelledby="summary-heading" className="grid gap-4 sm:grid-cols-3">
      <h2 id="summary-heading" className="sr-only">
        Financial summary
      </h2>
      {cards.map((c) => (
        <article
          key={c.title}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900/50"
        >
          <div
            className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br opacity-[0.12] ${c.accent}`}
            aria-hidden
          />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {c.title}
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white sm:text-3xl">
                {c.value}
              </p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{c.hint}</p>
            </div>
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.iconBg}`}
            >
              <c.icon className="h-5 w-5" aria-hidden />
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
