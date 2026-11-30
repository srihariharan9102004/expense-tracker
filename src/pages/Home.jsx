import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import SummaryCards from '../components/summary/SummaryCards'
import TransactionItem from '../components/transactitem/TransactionItem'
import PageMessage from '../components/pagemessage/PageMessage'
import { selectAllTransactions, selectIsLoading } from '../features/transactions/transactionsSelectors'

// how many latest transactions to show on the home page
const RECENT_COUNT = 3

function Home() {
  const transactions = useSelector(selectAllTransactions)
  const loading = useSelector(selectIsLoading)

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  const recent = transactions.slice(0, RECENT_COUNT)

  return (
    <>
      <SummaryCards />

      <section className="flex flex-col gap-4 rounded-card border border-line bg-white p-4 md:gap-5 md:p-7.5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold md:text-2xl">Recent transactions</h2>
          <Link to="/transactions" className="text-sm font-medium text-brand md:text-base">View all</Link>
        </div>

        {recent.length === 0 ? (
          <p className="py-8 text-center text-muted">No transactions yet</p>
        ) : (
          <ul>
            {recent.map((t) => (
              <TransactionItem
                key={t.id}
                id={t.id}
                title={t.title}
                category={t.category}
                date={t.date}
                amount={t.amount}
                type={t.type}
              />
            ))}
          </ul>
        )}

        <Link to="/add" className="rounded-field bg-brand px-6 py-3 text-center font-semibold text-white md:self-start">
          Add transaction
        </Link>
      </section>
    </>
  )
}

export default Home
