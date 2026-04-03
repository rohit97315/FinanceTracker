import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useMemo } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import { buildBalanceTrend, formatCurrency } from '../lib/finance'

export function BalanceTrendChart() {
  const transactions = useFinanceStore((s) => s.transactions)
  const openingBalance = useFinanceStore((s) => s.openingBalance)

  const data = useMemo(
    () => buildBalanceTrend(transactions, openingBalance, 6),
    [transactions, openingBalance],
  )

  if (data.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/30 dark:text-slate-400">
        Not enough data for a trend yet.
      </div>
    )
  }

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/50">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Balance trend
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            End-of-month balance (last 6 months)
          </p>
        </div>
      </div>
      <div className="h-[280px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: 'currentColor' }}
              className="text-slate-500"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tickFormatter={(v) =>
                v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v}`
              }
              tick={{ fontSize: 12, fill: 'currentColor' }}
              className="text-slate-500"
              tickLine={false}
              axisLine={false}
              width={56}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid rgb(226 232 240)',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.08)',
              }}
              formatter={(value) => [
                formatCurrency(Number(value ?? 0)),
                'Balance',
              ]}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#059669"
              strokeWidth={2}
              fill="url(#balFill)"
              dot={{ r: 3, strokeWidth: 2, fill: '#fff', stroke: '#059669' }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
