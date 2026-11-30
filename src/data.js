// Fixed lists used by the UI. The transactions themselves come from the API (db.json).

export const expenseCategories = ['Food', 'Travel', 'Bills', 'Shopping']
export const incomeCategories = ['Salary']

// every category the form can pick
export const categories = [...expenseCategories, ...incomeCategories]

// the category buttons on the transactions page
export const categoryFilters = ['All', ...expenseCategories]

// the type buttons on the transactions page ("value" is what we store, "label" is what we show)
export const typeFilters = [
  { value: 'All', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
]
