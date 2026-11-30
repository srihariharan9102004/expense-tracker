import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as api from '../../api'

// ---- async thunks: each one calls json-server and gives back the data ----
// The text is the name we will see in Redux DevTools, e.g. "transactions/fetchTransactions/pending".

export const fetchTransactions = createAsyncThunk('transactions/fetchTransactions', () => {
  return api.getTransactions()
})

export const addTransaction = createAsyncThunk('transactions/addTransaction', (data) => {
  return api.addTransaction(data) // the server gives back the saved transaction with its id
})

export const deleteTransaction = createAsyncThunk('transactions/deleteTransaction', async (id) => {
  await api.deleteTransaction(id)
  return id // the slice needs the id to remove it from the list
})

// ---- the slice ----
const initialState = {
  items: [],
  status: 'idle', // idle -> loading -> succeeded / failed (this is the status of the first load)
  error: '',
}

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {}, // all changes here come from the thunks below
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchTransactions.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchTransactions.rejected, (state) => {
        state.status = 'failed'
        state.error = 'Could not load the transactions. Is the server running? (npm run server)'
      })

      // add
      .addCase(addTransaction.pending, (state) => {
        state.error = ''
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        // push-style code is fine here: createSlice uses Immer, so this does not change the old state
        state.items.unshift(action.payload) // new transaction goes on top
      })
      .addCase(addTransaction.rejected, (state) => {
        state.error = 'Could not add the transaction. Is the server running?'
      })

      // delete
      .addCase(deleteTransaction.pending, (state) => {
        state.error = ''
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload)
      })
      .addCase(deleteTransaction.rejected, (state) => {
        state.error = 'Could not delete the transaction. Is the server running?'
      })
  },
})

export default transactionsSlice.reducer
