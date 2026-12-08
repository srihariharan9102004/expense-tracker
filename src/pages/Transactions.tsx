import TransactionList from '../components/transactlist/TransactionList'
import PageMessage from '../components/pagemessage/PageMessage'
import { selectFilteredTransactions, selectIsLoading } from '../features/transactions/transactionsSelectors'
import { useAppSelector } from '../store/hooks'

function Transactions() {
  // the selector already applies the category and type filters
  const transactions = useAppSelector(selectFilteredTransactions)
  const loading = useAppSelector(selectIsLoading)

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }
  return <TransactionList transactions={transactions} />
}
export default Transactions
