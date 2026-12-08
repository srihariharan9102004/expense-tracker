import { configureStore } from '@reduxjs/toolkit'
import transactionsReducer from '../features/transactions/transactionsSlice'
import filtersReducer, { saveFilters } from '../features/filters/filtersSlice'

// the one store of the app. The keys are the names we use in selectors: state.transactions, state.filters
export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    filters: filtersReducer,
  },
})

// the two types every typed hook and selector needs
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// save the filters whenever they change, so they are still selected after a refresh
let savedFilters = store.getState().filters
store.subscribe(() => {
  const currentFilters = store.getState().filters
  if (currentFilters !== savedFilters) {
    savedFilters = currentFilters
    saveFilters(currentFilters)
  }
})
