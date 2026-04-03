import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CATEGORY_OPTIONS, initialTransactions, OPENING_BALANCE } from '../data/mock'
import type {
  SortDir,
  SortField,
  Transaction,
  TransactionFilters,
  UserRole,
} from '../types'

const CATEGORY_SET = new Set<string>(['all', ...CATEGORY_OPTIONS])

function normalizeTransaction(raw: unknown): Transaction | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const id =
    typeof o.id === 'string'
      ? o.id
      : o.id != null && String(o.id).trim() !== ''
        ? String(o.id)
        : null
  if (!id || typeof o.date !== 'string') return null
  const amount =
    typeof o.amount === 'number' && Number.isFinite(o.amount)
      ? o.amount
      : parseFloat(String(o.amount))
  if (!Number.isFinite(amount) || amount < 0) return null
  const type = o.type === 'income' || o.type === 'expense' ? o.type : 'expense'
  const category = typeof o.category === 'string' && o.category ? o.category : 'Other'
  const description = typeof o.description === 'string' ? o.description : '—'
  return { id, date: o.date, amount, category, type, description }
}

function normalizeFilters(raw: unknown): TransactionFilters {
  const f = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const typeFilter =
    f.typeFilter === 'income' || f.typeFilter === 'expense' || f.typeFilter === 'all'
      ? f.typeFilter
      : 'all'
  const cat =
    typeof f.category === 'string' && f.category.trim() !== '' && CATEGORY_SET.has(f.category)
      ? f.category
      : 'all'
  const search = typeof f.search === 'string' ? f.search : ''
  return { typeFilter, category: cat, search }
}

function mergePersisted(persisted: unknown, current: FinanceState): FinanceState {
  if (!persisted || typeof persisted !== 'object') return current
  const p = persisted as Partial<Record<string, unknown>>

  const transactions = Array.isArray(p.transactions)
    ? p.transactions.map(normalizeTransaction).filter((t): t is Transaction => t !== null)
    : current.transactions

  const filters = normalizeFilters(p.filters)

  const role = p.role === 'admin' || p.role === 'viewer' ? p.role : current.role
  const darkMode = typeof p.darkMode === 'boolean' ? p.darkMode : current.darkMode
  const openingBalance =
    typeof p.openingBalance === 'number' && Number.isFinite(p.openingBalance)
      ? p.openingBalance
      : current.openingBalance
  const sortField =
    p.sortField === 'date' || p.sortField === 'amount' ? p.sortField : current.sortField
  const sortDir =
    p.sortDir === 'asc' || p.sortDir === 'desc' ? p.sortDir : current.sortDir

  return {
    ...current,
    transactions,
    filters,
    role,
    darkMode,
    openingBalance,
    sortField,
    sortDir,
  }
}

function uid() {
  return crypto.randomUUID()
}

export interface FinanceState {
  openingBalance: number
  transactions: Transaction[]
  role: UserRole
  darkMode: boolean
  filters: TransactionFilters
  sortField: SortField
  sortDir: SortDir
  setRole: (role: UserRole) => void
  toggleDarkMode: () => void
  setFilters: (patch: Partial<TransactionFilters>) => void
  setSort: (field: SortField, dir?: SortDir) => void
  addTransaction: (t: Omit<Transaction, 'id'>) => void
  updateTransaction: (id: string, patch: Partial<Transaction>) => void
  removeTransaction: (id: string) => void
  resetDemoData: () => void
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      openingBalance: OPENING_BALANCE,
      transactions: initialTransactions,
      role: 'viewer',
      darkMode: false,
      filters: {
        typeFilter: 'all',
        category: 'all',
        search: '',
      },
      sortField: 'date',
      sortDir: 'desc',

      setRole: (role) => set({ role }),

      toggleDarkMode: () =>
        set((s) => {
          const next = !s.darkMode
          if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('dark', next)
          }
          return { darkMode: next }
        }),

      setFilters: (patch) =>
        set((s) => ({
          filters: { ...s.filters, ...patch },
        })),

      setSort: (field, dir) =>
        set((s) => {
          if (dir) return { sortField: field, sortDir: dir }
          if (s.sortField === field) {
            return { sortDir: s.sortDir === 'asc' ? 'desc' : 'asc' }
          }
          return { sortField: field, sortDir: 'desc' }
        }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [
            { ...t, id: uid() },
            ...s.transactions,
          ].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
          ),
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions
            .map((x) => (x.id === id ? { ...x, ...patch } : x))
            .sort(
              (a, b) =>
                new Date(b.date).getTime() - new Date(a.date).getTime(),
            ),
        })),

      removeTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      resetDemoData: () =>
        set({
          transactions: [...initialTransactions],
          openingBalance: OPENING_BALANCE,
          filters: {
            typeFilter: 'all',
            category: 'all',
            search: '',
          },
          sortField: 'date',
          sortDir: 'desc',
        }),
    }),
    {
      name: 'finflow-state',
      merge: (persisted, current) => mergePersisted(persisted, current as FinanceState),
      partialize: (s) => ({
        transactions: s.transactions,
        openingBalance: s.openingBalance,
        role: s.role,
        darkMode: s.darkMode,
        filters: s.filters,
        sortField: s.sortField,
        sortDir: s.sortDir,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode && typeof document !== 'undefined') {
          document.documentElement.classList.add('dark')
        }
      },
    },
  ),
)
