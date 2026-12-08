// api.ts - everything that talks to the server lives in this file.
// The server address comes from the .env file, so it is not written in the code.
import type { NewTransaction, Transaction } from './types/transaction'

const API_URL = import.meta.env.VITE_API_URL

// json-server can give the id as a number (older data, or the very first item).
// The app always wants a text id, so we change it here, in one place.
interface ApiTransaction extends Omit<Transaction, 'id'> {
  id: string | number
}

function toTransaction(item: ApiTransaction): Transaction {
  return { ...item, id: String(item.id) }
}

// newest transaction first (json-server keeps the items in the order they were added)
export async function getTransactions(): Promise<Transaction[]> {
  const response = await fetch(`${API_URL}/transactions`)
  if (!response.ok) throw new Error('Could not load the transactions')
  const items: ApiTransaction[] = await response.json()
  return items.map(toTransaction).reverse()
}

// the server gives the new transaction its id
export async function addTransaction(data: NewTransaction): Promise<Transaction> {
  const response = await fetch(`${API_URL}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Could not add the transaction')
  const saved: ApiTransaction = await response.json()
  return toTransaction(saved)
}

export async function deleteTransaction(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/transactions/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error('Could not delete the transaction')
}
