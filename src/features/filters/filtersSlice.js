import { createSlice } from '@reduxjs/toolkit'
import { categoryFilters, typeFilters } from '../../data'

const STORAGE_KEY = 'expense-tracker-filters'
const defaultFilters = { category: 'All', type: 'All' }

// The selected filters are remembered after a refresh.
// If localStorage is empty or holds something strange, we start with "All".
function loadFilters() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    const categoryIsValid = categoryFilters.includes(saved.category)
    const typeIsValid = typeFilters.some((t) => t.value === saved.type)
    if (categoryIsValid && typeIsValid) {
      return saved
    }
  } catch {
    // nothing saved yet, or storage is blocked
  }
  return defaultFilters
}

// called from store.js every time the filters change
export function saveFilters(filters) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters))
  } catch {
    // the app still works without saving
  }
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState: loadFilters(),
  reducers: {
    setCategory(state, action) {
      state.category = action.payload
    },
    setType(state, action) {
      state.type = action.payload
    },
    clearFilters() {
      return defaultFilters
    },
  },
})

export const { setCategory, setType, clearFilters } = filtersSlice.actions

// small selectors for the two values
export const selectCategoryFilter = (state) => state.filters.category
export const selectTypeFilter = (state) => state.filters.type

export default filtersSlice.reducer
