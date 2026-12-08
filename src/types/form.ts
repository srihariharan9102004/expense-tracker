import type { Category, TransactionType } from './transaction'

// What is typed in the add form. Everything the user types is text (even the amount),
// type and category are '' until the user chooses something.
export interface FormValues {
  title: string
  amount: string
  type: TransactionType | ''
  category: Category | ''
  date: string
}

// one message for every wrong field, for example { title: 'Title is required' }
export type FormErrors = Partial<Record<keyof FormValues, string>>
