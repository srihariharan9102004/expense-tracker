// The types used all over the app. Write them once here, import them where needed.

export type TransactionType = 'income' | 'expense'

export type Category = 'Food' | 'Travel' | 'Bills' | 'Shopping' | 'Salary'

export interface Transaction {
  id: string
  title: string
  amount: number
  type: TransactionType
  category: Category
  date: string // "2026-11-09"
}

// what the add form gives us: a transaction without an id (the server makes the id)
export type NewTransaction = Omit<Transaction, 'id'>

export interface Totals {
  income: number
  expense: number
  balance: number
}

// how much was spent in each category: { Food: 850, Travel: 120, ... }
export type CategoryTotals = Record<Category, number>

export interface MonthlyTotals extends Totals {
  month: string // "2026-11"
}

// the status of the first load of the list
export type LoadStatus = 'idle' | 'loading' | 'succeeded' | 'failed'
