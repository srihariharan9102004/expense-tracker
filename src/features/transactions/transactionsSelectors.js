import { createSelector } from '@reduxjs/toolkit'
import { categories } from '../../data'
import { selectCategoryFilter, selectTypeFilter } from '../filters/filtersSlice'

// ---- simple selectors: just read a value from the store ----
export const selectAllTransactions = (state) => state.transactions.items
export const selectError = (state) => state.transactions.error

// true until the first load has finished (idle = not started yet)
export const selectIsLoading = (state) =>
  state.transactions.status === 'idle' || state.transactions.status === 'loading'

// one transaction by the id from the URL (the URL gives text, the ids are numbers)
export const selectTransactionById = (state, id) =>
  state.transactions.items.find((t) => String(t.id) === String(id))

// ---- calculated selectors ----
// createSelector remembers its last answer and only calculates again when the transactions change.

function sumOf(list) {
  return list.reduce((total, t) => total + t.amount, 0)
}

// replaces the old useTotals hook
export const selectTotals = createSelector([selectAllTransactions], (transactions) => {
  const income = sumOf(transactions.filter((t) => t.type === 'income'))
  const expense = sumOf(transactions.filter((t) => t.type === 'expense'))
  return { income, expense, balance: income - expense }
})

// how much was spent in each category: { Food: 850, Travel: 120, ... }
export const selectCategoryTotals = createSelector([selectAllTransactions], (transactions) => {
  const expenses = transactions.filter((t) => t.type === 'expense')
  const totals = {}
  for (const category of categories) {
    totals[category] = sumOf(expenses.filter((t) => t.category === category))
  }
  return totals
})

// the list for the transactions page, using the selected category and type
export const selectFilteredTransactions = createSelector(
  [selectAllTransactions, selectCategoryFilter, selectTypeFilter],
  (transactions, category, type) =>
    transactions.filter(
      (t) => (category === 'All' || t.category === category) && (type === 'All' || t.type === type),
    ),
)

// bonus: income, expense and balance for every month, newest month first
// [{ month: '2026-11', income: 12300, expense: 4620, balance: 7680 }, ...]
export const selectMonthlyTotals = createSelector([selectAllTransactions], (transactions) => {
  const months = {}

  for (const t of transactions) {
    const month = t.date.slice(0, 7) // "2026-11-09" -> "2026-11"
    if (!months[month]) {
      months[month] = { month, income: 0, expense: 0 }
    }
    months[month][t.type] += t.amount
  }

  return Object.values(months)
    .sort((a, b) => b.month.localeCompare(a.month))
    .map((m) => ({ ...m, balance: m.income - m.expense }))
})
