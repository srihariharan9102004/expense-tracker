import { useSelector } from 'react-redux'
import TransactionList from '../components/transactlist/TransactionList'
import PageMessage from '../components/pagemessage/PageMessage'
import { selectFilteredTransactions, selectIsLoading } from '../features/transactions/transactionsSelectors'

function Transactions() {
  // the selector already applies the category and type filters
  const transactions = useSelector(selectFilteredTransactions)
  const loading = useSelector(selectIsLoading)

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  return <TransactionList transactions={transactions} />
}

export default Transactions
