import { useNavigate } from 'react-router-dom'
import TransactionForm from '../components/transactform/TransactionForm'
import { addTransaction } from '../features/transactions/transactionsSlice'
import { useAppDispatch } from '../store/hooks'
import type { NewTransaction } from '../types/transaction'

function AddTransaction() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  // save the transaction with the thunk, then go to the list page.
  // unwrap() gives the saved data, or throws an error if the server failed.
  async function handleAdd(data: NewTransaction): Promise<boolean> {
    try {
      await dispatch(addTransaction(data)).unwrap()
      navigate('/transactions')
      return true
    } catch {
      return false // the error message is shown at the top of the page
    }
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <TransactionForm onAdd={handleAdd} />
    </div>
  )
}

export default AddTransaction
