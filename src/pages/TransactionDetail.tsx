import { Link, useParams, useNavigate } from 'react-router-dom'
import Badge from '../components/badge/Badge'
import PageMessage from '../components/pagemessage/PageMessage'
import { deleteTransaction } from '../features/transactions/transactionsSlice'
import { selectTransactionById, selectIsLoading } from '../features/transactions/transactionsSelectors'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { formatCurrency, formatDate } from '../utils'

// the white card used by this page
const cardStyle =
  'mx-auto flex w-full max-w-160 flex-col gap-3 rounded-card border border-line bg-white p-5 md:gap-4 md:p-8.5'

function TransactionDetail() {
  const { id } = useParams<{ id: string }>() // the :id from the URL
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const transaction = useAppSelector((state) => selectTransactionById(state, id))
  const loading = useAppSelector(selectIsLoading)

  async function handleDelete() {
    if (!transaction) return

    const result = await dispatch(deleteTransaction(transaction.id))
    // go back to the list only when the server really deleted it
    if (deleteTransaction.fulfilled.match(result)) {
      navigate('/transactions')
    }
  }

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  // the list is loaded, but there is no transaction with this id
  if (!transaction) {
    return (
      <section className={cardStyle}>
        <h2 className="text-xl font-bold md:text-2xl">Transaction not found</h2>
        <p className="text-muted">There is no transaction with id {id}.</p>
        <Link to="/transactions" className="font-medium text-brand">Back to transactions</Link>
      </section>
    )
  }

  const isIncome = transaction.type === 'income'
  const rowStyle = 'flex items-center justify-between border-b border-line py-3 text-sm md:py-3.5 md:text-base'

  return (
    <section className={cardStyle}>
      <Link to="/transactions" className="font-medium text-brand">Back to transactions</Link>

      <h2 className="text-xl font-bold md:text-2xl">{transaction.title}</h2>
      <p className={`text-3xl font-bold md:text-4xl ${isIncome ? 'text-income' : 'text-expense'}`}>
        {isIncome ? '+' : '–'} {formatCurrency(transaction.amount)}
      </p>

      <dl className="border-t border-line">
        <div className={rowStyle}>
          <dt className="text-muted">Category</dt>
          <dd><Badge category={transaction.category} /></dd>
        </div>
        <div className={rowStyle}>
          <dt className="text-muted">Type</dt>
          <dd>{isIncome ? 'Income' : 'Expense'}</dd>
        </div>
        <div className={rowStyle}>
          <dt className="text-muted">Date</dt>
          <dd>{formatDate(transaction.date)}</dd>
        </div>
        <div className={rowStyle}>
          <dt className="text-muted">Transaction id</dt>
          <dd>{transaction.id}</dd>
        </div>
      </dl>

      <button type="button" onClick={handleDelete}
        className="cursor-pointer rounded-field border border-expense bg-expense-soft px-6 py-3 font-semibold text-expense md:self-start">  Delete transaction </button>
    </section>
  )
}

export default TransactionDetail
