import type { Category, TransactionType } from './transaction'

// the filter buttons: one extra choice, "All"
export type CategoryFilter = 'All' | Category
export type TypeFilter = 'All' | TransactionType

export interface FiltersState {
  category: CategoryFilter
  type: TypeFilter
}

// one type button: "value" is what we store, "label" is what we show
export interface TypeFilterOption {
  value: TypeFilter
  label: string
}
