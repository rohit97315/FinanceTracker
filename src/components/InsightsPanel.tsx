import { Lightbulb, TrendingDown, TrendingUp } from 'lucide-react'
import { useInsights } from '../hooks/useInsights'
import { formatCurrency } from '../lib/finance'

export function InsightsPanel() {
  const {
    highestCategory,
    monthComparison,
    savingsRate,
  } = useInsights()

  return (
    <section
      aria-labelledby="insights-heading"
      className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-white p-5 shadow-sm dark:border-slate-700/80 dark:from-slate-900/80 dark:to-slate-950/80"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
          <Lightbulb className="h-5 w-5" aria-hidden />
        </div>
        <div>
          <h3
            id="insights-heading"
            className="text-base font-semibold text-slate-900 dark:text-white"
          >
            Insights
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Quick takeaways from your data
          </p>
        </div>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700/80 dark:bg-slate-900/40">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Highest spending
          </p>
          {highestCategory ? (
            <>
              <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {highestCategory.name}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {formatCurrency(highestCategory.amount)} total
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-500">No expenses recorded yet.</p>
          )}
        </li>

        <li className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700/80 dark:bg-slate-900/40">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Month vs month
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="font-medium text-slate-800 dark:text-slate-100">
              {monthComparison.currentLabel}
            </span>{' '}
            expenses vs{' '}
            <span className="font-medium">{monthComparison.previousLabel}</span>
          </p>
          <div className="mt-2 flex items-center gap-2">
            {monthComparison.expenseDeltaPercent !== null ? (
              <>
                {monthComparison.expenseDeltaPercent <= 0 ? (
                  <TrendingDown className="h-4 w-4 text-emerald-600" aria-hidden />
                ) : (
                  <TrendingUp className="h-4 w-4 text-rose-600" aria-hidden />
                )}
                <span
                  className={
                    monthComparison.expenseDeltaPercent <= 0
                      ? 'text-sm font-medium text-emerald-700 dark:text-emerald-400'
                      : 'text-sm font-medium text-rose-700 dark:text-rose-400'
                  }
                >
                  {monthComparison.expenseDeltaPercent > 0 ? '+' : ''}
                  {monthComparison.expenseDeltaPercent.toFixed(1)}% spending vs last month
                </span>
              </>
            ) : (
              <span className="text-sm text-slate-500">Not enough history.</span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            This month: {formatCurrency(monthComparison.currentExpense)} · Previous:{' '}
            {formatCurrency(monthComparison.previousExpense)}
          </p>
        </li>

        <li className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700/80 dark:bg-slate-900/40 sm:col-span-2 lg:col-span-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Savings rate (this month)
          </p>
          {savingsRate !== null ? (
            <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {savingsRate.toFixed(1)}%
              <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">
                of income saved
              </span>
            </p>
          ) : (
            <p className="mt-2 text-sm text-slate-500">No income recorded this month.</p>
          )}
        </li>
      </ul>
    </section>
  )
}
