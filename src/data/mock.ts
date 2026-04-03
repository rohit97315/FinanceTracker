import type { Transaction } from '../types'

/** Opening balance used when computing total balance */
export const OPENING_BALANCE = 8_200

const base: Transaction[] = [
  {
    id: 't1',
    date: '2026-03-28',
    amount: 120,
    category: 'Groceries',
    type: 'expense',
    description: 'Weekly groceries',
  },
  {
    id: 't2',
    date: '2026-03-26',
    amount: 3_200,
    category: 'Salary',
    type: 'income',
    description: 'March salary',
  },
  {
    id: 't3',
    date: '2026-03-24',
    amount: 45,
    category: 'Transport',
    type: 'expense',
    description: 'Transit pass',
  },
  {
    id: 't4',
    date: '2026-03-20',
    amount: 89,
    category: 'Entertainment',
    type: 'expense',
    description: 'Concert tickets',
  },
  {
    id: 't5',
    date: '2026-03-18',
    amount: 210,
    category: 'Utilities',
    type: 'expense',
    description: 'Electric bill',
  },
  {
    id: 't6',
    date: '2026-03-15',
    amount: 650,
    category: 'Housing',
    type: 'expense',
    description: 'Rent share',
  },
  {
    id: 't7',
    date: '2026-03-12',
    amount: 42,
    category: 'Groceries',
    type: 'expense',
    description: 'Corner store',
  },
  {
    id: 't8',
    date: '2026-03-08',
    amount: 120,
    category: 'Health',
    type: 'expense',
    description: 'Pharmacy',
  },
  {
    id: 't9',
    date: '2026-03-05',
    amount: 28,
    category: 'Subscriptions',
    type: 'expense',
    description: 'Streaming',
  },
  {
    id: 't10',
    date: '2026-03-02',
    amount: 450,
    category: 'Freelance',
    type: 'income',
    description: 'Design project',
  },
  {
    id: 't11',
    date: '2026-02-26',
    amount: 3_200,
    category: 'Salary',
    type: 'income',
    description: 'February salary',
  },
  {
    id: 't12',
    date: '2026-02-20',
    amount: 780,
    category: 'Housing',
    type: 'expense',
    description: 'Rent',
  },
  {
    id: 't13',
    date: '2026-02-14',
    amount: 195,
    category: 'Groceries',
    type: 'expense',
    description: 'Bulk shop',
  },
  {
    id: 't14',
    date: '2026-02-08',
    amount: 64,
    category: 'Transport',
    type: 'expense',
    description: 'Fuel',
  },
]

export const initialTransactions: Transaction[] = base.sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)

export const CATEGORY_OPTIONS = [
  'Salary',
  'Freelance',
  'Groceries',
  'Housing',
  'Utilities',
  'Transport',
  'Entertainment',
  'Health',
  'Subscriptions',
  'Other',
] as const
