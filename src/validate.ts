import { categories, incomeCategories } from './data'
import { formatCurrency, getToday } from './utils'
import type { FormErrors, FormValues } from './types/form'

// the rules, written once so they are easy to change
export const MIN_TITLE_LENGTH = 3
export const MAX_AMOUNT = 1000000
export const MAX_DECIMALS = 2

// 12   12.5   12.50   (-5 also passes this check, so we can say "more than 0")
const NUMBER_PATTERN = /^-?\d*\.?\d+$/

function countDecimals(text: string): number {
  const parts = text.split('.')
  return parts.length > 1 ? parts[1].length : 0
}

// Gives back an object with one message for every wrong field.
// An empty object {} means the form is fine.
// Example: { title: 'Title is required', amount: 'Amount must be more than 0' }
export function validate(form: FormValues): FormErrors {
  const errors: FormErrors = {}
  const title = form.title.trim()
  const amount = form.amount.trim()

  if (title === '') {
    errors.title = 'Title is required'
  } else if (title.length < MIN_TITLE_LENGTH) {
    errors.title = `Title must be at least ${MIN_TITLE_LENGTH} characters`
  }

  if (amount === '') {
    errors.amount = 'Amount is required'
  } else if (!NUMBER_PATTERN.test(amount)) {
    errors.amount = 'Amount must be a number'
  } else if (Number(amount) <= 0) {
    errors.amount = 'Amount must be more than 0'
  } else if (Number(amount) > MAX_AMOUNT) {
    errors.amount = `Amount cannot be more than ${formatCurrency(MAX_AMOUNT)}`
  } else if (countDecimals(amount) > MAX_DECIMALS) {
    errors.amount = `Amount can have at most ${MAX_DECIMALS} decimal places`
  }

  if (form.type === '') {
    errors.type = 'Please choose Income or Expense'
  }

  if (form.category === '') {
    errors.category = 'Category is required'
  } else if (!categories.includes(form.category)) {
    errors.category = 'Please choose a category from the list'
  } else if (incomeCategories.includes(form.category) && form.type !== 'income') {
    errors.category = `${form.category} can only be chosen for income`
  }

  if (form.date === '') {
    errors.date = 'Date is required'
  } else if (form.date > getToday()) {
    // "2026-11-28" style dates can be compared as plain text
    errors.date = 'Date cannot be in the future'
  }

  return errors
}
