import { createSelector } from '@reduxjs/toolkit'
import { categories } from '../../data'
import { selectCategoryFilter, selectTypeFilter } from '../filters/filtersSlice'
import type { RootState } from '../../store/store'
import type { CategoryTotals, MonthlyTotals, Totals, Transaction } from '../../types/transaction'

// ---- simple selectors: just read a value from the store ----
export const selectAllTransactions = (state: RootState): Transaction[] => state.transactions.items
export const selectError = (state: RootState): string => state.transactions.error

// true until the first load has finished (idle = not started yet)
export const selectIsLoading = (state: RootState): boolean =>
  state.transactions.status === 'idle' || state.transactions.status === 'loading'

// one transaction by the id from the URL (the id can be undefined if the URL has no id)
export const selectTransactionById = (state: RootState, id: string | undefined): Transaction | undefined =>
  state.transactions.items.find((t) => t.id === id)

// ---- calculated selectors ----
// createSelector remembers its last answer and only calculates again when the transactions change.

function sumOf(list: Transaction[]): number {
  return list.reduce((total, t) => total + t.amount, 0)
}

// replaces the old useTotals hook
export const selectTotals = createSelector([selectAllTransactions], (transactions): Totals => {
  const income = sumOf(transactions.filter((t) => t.type === 'income'))
  const expense = sumOf(transactions.filter((t) => t.type === 'expense'))
  return { income, expense, balance: income - expense }
})

export const selectCategoryTotals = createSelector([selectAllTransactions], (transactions): CategoryTotals => {
  const expenses = transactions.filter((t) => t.type === 'expense')

  const totals = {} as CategoryTotals
  for (const category of categories) {
    totals[category] = sumOf(expenses.filter((t) => t.category === category))
  }
  return totals
})

// the list for the transactions page, using the selected category and type
export const selectFilteredTransactions = createSelector(
  [selectAllTransactions, selectCategoryFilter, selectTypeFilter],
  (transactions, category, type): Transaction[] =>
    transactions.filter(
      (t) => (category === 'All' || t.category === category) && (type === 'All' || t.type === type),
    ),
)
export const selectMonthlyTotals = createSelector([selectAllTransactions], (transactions): MonthlyTotals[] => {
  const months: Record<string, MonthlyTotals> = {}

  for (const t of transactions) {
    const month = t.date.slice(0, 7) // "2026-11-09" -> "2026-11"
    if (!months[month]) {
      months[month] = { month, income: 0, expense: 0, balance: 0 }
    }
    months[month][t.type] += t.amount
  }

  return Object.values(months)
    .sort((a, b) => b.month.localeCompare(a.month))
    .map((m) => ({ ...m, balance: m.income - m.expense }))
})
