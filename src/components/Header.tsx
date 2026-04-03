import {
  Download,
  Moon,
  RefreshCw,
  Shield,
  Sun,
  Wallet,
} from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import type { Transaction, UserRole } from '../types'

function exportJson(transactions: Transaction[]) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: 'application/json',
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `finflow-transactions-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

function exportCsv(transactions: Transaction[]) {
  const header = ['date', 'amount', 'category', 'type', 'description']
  const rows = transactions.map((t) =>
    [t.date, t.amount, t.category, t.type, `"${t.description.replace(/"/g, '""')}"`].join(
      ',',
    ),
  )
  const csv = [header.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `finflow-transactions-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}

export function Header() {
  const role = useFinanceStore((s) => s.role)
  const setRole = useFinanceStore((s) => s.setRole)
  const darkMode = useFinanceStore((s) => s.darkMode)
  const toggleDarkMode = useFinanceStore((s) => s.toggleDarkMode)
  const transactions = useFinanceStore((s) => s.transactions)
  const resetDemoData = useFinanceStore((s) => s.resetDemoData)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
            <Wallet className="h-6 w-6" aria-hidden />
          </div>
          <div className="text-left">
            <p className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              FinanceTracker
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Personal finance overview
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
            <Shield className="h-4 w-4 text-slate-500" aria-hidden />
            <span className="sr-only">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="cursor-pointer bg-transparent font-medium text-slate-800 outline-none dark:text-slate-100"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {role === 'admin' && (
            <>
              <button
                type="button"
                onClick={() => exportCsv(transactions)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4" />
                CSV
              </button>
              <button
                type="button"
                onClick={() => exportJson(transactions)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4" />
                JSON
              </button>
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 transition hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/50 dark:text-amber-100 dark:hover:bg-amber-950"
                title="Reset transactions to demo data"
              >
                <RefreshCw className="h-4 w-4" />
                Reset demo
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
