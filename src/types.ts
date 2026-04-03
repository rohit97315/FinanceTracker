export type TransactionType = 'income' | 'expense'

export type UserRole = 'viewer' | 'admin'

export interface Transaction {
  id: string
  date: string
  amount: number
  category: string
  type: TransactionType
  description: string
}

export type SortField = 'date' | 'amount'
export type SortDir = 'asc' | 'desc'

export interface TransactionFilters {
  typeFilter: 'all' | TransactionType
  category: string
  search: string
}
