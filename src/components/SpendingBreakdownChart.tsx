import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { useMemo } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import { categoryColor, formatCurrency, spendingByCategory } from '../lib/finance'

export function SpendingBreakdownChart() {
  const transactions = useFinanceStore((s) => s.transactions)

  const data = useMemo(() => spendingByCategory(transactions), [transactions])

  if (data.length === 0) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/30 dark:text-slate-400">
        No expense data to chart yet.
      </div>
    )
  }

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/50">
      <div className="mb-2">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          Spending by category
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Share of total expenses
        </p>
      </div>
      <div className="h-[300px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={88}
              paddingAngle={2}
            >
              {data.map((_, i) => (
                <Cell key={data[i].name} fill={categoryColor(i)} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(Number(value ?? 0))}
              contentStyle={{
                borderRadius: 12,
                border: '1px solid rgb(226 232 240)',
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-xs text-slate-600 dark:text-slate-300">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
