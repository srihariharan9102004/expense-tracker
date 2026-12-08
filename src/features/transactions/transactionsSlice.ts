import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as api from '../../api'
import type { LoadStatus, NewTransaction, Transaction } from '../../types/transaction'

export const fetchTransactions = createAsyncThunk<Transaction[]>('transactions/fetchTransactions', () => {
  return api.getTransactions()
})

export const addTransaction = createAsyncThunk<Transaction, NewTransaction>(
  'transactions/addTransaction',
  (data) => {
    return api.addTransaction(data) // the server gives back the saved transaction with its id
  },
)

export const deleteTransaction = createAsyncThunk<string, string>(
  'transactions/deleteTransaction',
  async (id) => {
    await api.deleteTransaction(id)
    return id // the slice needs the id to remove it from the list
  },
)

// ---- the slice ----
interface TransactionsState {
  items: Transaction[]
  status: LoadStatus // idle -> loading -> succeeded / failed (this is the status of the first load)
  error: string
}

const initialState: TransactionsState = {
  items: [],
  status: 'idle',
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
