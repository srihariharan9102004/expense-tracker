import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { categoryFilters, typeFilters } from '../../data'
import type { RootState } from '../../store/store'
import type { CategoryFilter, FiltersState, TypeFilter } from '../../types/filters'

const STORAGE_KEY = 'expense-tracker-filters'
const defaultFilters: FiltersState = { category: 'All', type: 'All' }

// Checks the text we read from localStorage. If it passes, TypeScript knows it is a FiltersState.
function isFiltersState(value: unknown): value is FiltersState {
  if (typeof value !== 'object' || value === null) return false
  if (!('category' in value) || !('type' in value)) return false

  const categoryIsValid = categoryFilters.some((c) => c === value.category)
  const typeIsValid = typeFilters.some((t) => t.value === value.type)
  return categoryIsValid && typeIsValid
}

// The selected filters are remembered after a refresh.
// If localStorage is empty or holds something strange, we start with "All".
function loadFilters(): FiltersState {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (isFiltersState(saved)) {
      return saved
    }
  } catch {
// no need
  }
  return defaultFilters
}

// called from store.ts every time the filters change
export function saveFilters(filters: FiltersState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters))
  } catch {
    // no need
  }
}

const initialState: FiltersState = loadFilters()

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<CategoryFilter>) {
      state.category = action.payload
    },
    setType(state, action: PayloadAction<TypeFilter>) {
      state.type = action.payload
    },
    clearFilters() {
      return defaultFilters
    },
  },
})

export const { setCategory, setType, clearFilters } = filtersSlice.actions

// small selectors for the two values
export const selectCategoryFilter = (state: RootState): CategoryFilter => state.filters.category
export const selectTypeFilter = (state: RootState): TypeFilter => state.filters.type

export default filtersSlice.reducer
