import { ArrowDown, ArrowUp, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useFilteredTransactions } from '../hooks/useFilteredTransactions'
import { CATEGORY_OPTIONS } from '../data/mock'
import { formatCurrency, formatShortDate } from '../lib/finance'
import { useFinanceStore } from '../store/useFinanceStore'
import type { Transaction } from '../types'
import { TransactionFormModal } from './TransactionFormModal'

export function TransactionsPanel() {
  const role = useFinanceStore((s) => s.role)
  const filters = useFinanceStore((s) => s.filters)
  const setFilters = useFinanceStore((s) => s.setFilters)

  const filtersActive =
    Boolean(filters.search.trim()) ||
    filters.typeFilter !== 'all' ||
    filters.category !== 'all'

  const clearFilters = () =>
    setFilters({ typeFilter: 'all', category: 'all', search: '' })
  const sortField = useFinanceStore((s) => s.sortField)
  const sortDir = useFinanceStore((s) => s.sortDir)
  const setSort = useFinanceStore((s) => s.setSort)
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)
  const removeTransaction = useFinanceStore((s) => s.removeTransaction)
  const totalTransactions = useFinanceStore((s) => s.transactions.length)

  const rows = useFilteredTransactions()
  const filteredDown = rows.length < totalTransactions

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [modalKey, setModalKey] = useState(0)

  const categoryChoices = useMemo(
    () => ['all', ...CATEGORY_OPTIONS] as const,
    [],
  )

  const openAdd = () => {
    setEditing(null)
    setModalKey((k) => k + 1)
    setModalOpen(true)
  }

  const openEdit = (t: Transaction) => {
    setEditing(t)
    setModalOpen(true)
  }

  const onSave = (payload: Omit<Transaction, 'id'>) => {
    if (editing) updateTransaction(editing.id, payload)
    else addTransaction(payload)
  }

  return (
    <section
      aria-labelledby="tx-heading"
      className="rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-900/50"
    >
      <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3
            id="tx-heading"
            className="text-lg font-semibold text-slate-900 dark:text-white"
          >
            Transactions
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Filter, sort, and {role === 'admin' ? 'manage' : 'review'} activity
            {totalTransactions > 0 && (
              <span className="mt-1 block text-slate-600 dark:text-slate-300">
                {filtersActive || filteredDown
                  ? `Showing ${rows.length} of ${totalTransactions} transactions`
                  : `${totalTransactions} transaction${totalTransactions === 1 ? '' : 's'}`}
              </span>
            )}
          </p>
        </div>
        {role === 'admin' && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            Add transaction
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800 lg:flex-row lg:flex-wrap lg:items-center">
        <label className="relative flex min-w-[200px] flex-1 items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search description, category, amount…"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none ring-emerald-500/30 placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <select
            value={filters.typeFilter}
            onChange={(e) =>
              setFilters({
                typeFilter: e.target.value as typeof filters.typeFilter,
              })
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            aria-label="Filter by type"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={filters.category}
            onChange={(e) => setFilters({ category: e.target.value })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            aria-label="Filter by category"
          >
            {categoryChoices.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'All categories' : c}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setSort('date')}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            Date
            {sortField === 'date' &&
              (sortDir === 'desc' ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              ))}
          </button>
          <button
            type="button"
            onClick={() => setSort('amount')}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            Amount
            {sortField === 'amount' &&
              (sortDir === 'desc' ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              ))}
          </button>

          {filtersActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="max-h-[min(70vh,56rem)] overflow-auto">
        {rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <p className="text-base font-medium text-slate-700 dark:text-slate-200">
              No transactions match your filters
            </p>
            <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
              Try clearing search or widening filters.{' '}
              {role === 'admin' && 'You can also add a new transaction.'}
            </p>
            {role === 'admin' && (
              <button
                type="button"
                onClick={openAdd}
                className="mt-2 text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                Add a transaction
              </button>
            )}
          </div>
        ) : (
          <table className="min-w-[640px] w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                <th scope="col" className="px-5 py-3">
                  Date
                </th>
                <th scope="col" className="px-5 py-3">
                  Description
                </th>
                <th scope="col" className="px-5 py-3">
                  Category
                </th>
                <th scope="col" className="px-5 py-3">
                  Type
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Amount
                </th>
                {role === 'admin' && (
                  <th scope="col" className="px-5 py-3 text-right">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((t) => (
                <tr
                  key={t.id}
                  className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600 dark:text-slate-300">
                    {formatShortDate(t.date)}
                  </td>
                  <td className="max-w-[220px] px-5 py-3 text-slate-900 dark:text-slate-100">
                    <span className="line-clamp-2">{t.description}</span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600 dark:text-slate-300">
                    {t.category}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3">
                    <span
                      className={
                        t.type === 'income'
                          ? 'inline-flex rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300'
                          : 'inline-flex rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:text-rose-300'
                      }
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`whitespace-nowrap px-5 py-3 text-right font-semibold tabular-nums ${
                      t.type === 'income'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '−'}
                    {formatCurrency(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="whitespace-nowrap px-5 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(t)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                          aria-label={`Edit ${t.description}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTransaction(t.id)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
                          aria-label={`Delete ${t.description}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionFormModal
        key={editing?.id ?? `new-${modalKey}`}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={onSave}
        initial={editing}
      />
    </section>
  )
}
