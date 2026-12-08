// Fixed lists used by the UI. The transactions themselves come from the API (db.json).
import type { Category } from './types/transaction'
import type { CategoryFilter, TypeFilterOption } from './types/filters'

export const expenseCategories: Category[] = ['Food', 'Travel', 'Bills', 'Shopping']
export const incomeCategories: Category[] = ['Salary']

// every category the form can pick
export const categories: Category[] = [...expenseCategories, ...incomeCategories]

// the category buttons on the transactions page
export const categoryFilters: CategoryFilter[] = ['All', ...expenseCategories]

// the type buttons on the transactions page
export const typeFilters: TypeFilterOption[] = [
  { value: 'All', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
]

// checks a piece of text (a select value, a model label ...) and tells TypeScript it is a Category
export function isCategory(value: string): value is Category {
  return categories.some((category) => category === value)
}
