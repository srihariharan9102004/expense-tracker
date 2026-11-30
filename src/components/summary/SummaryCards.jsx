import { useTransactions } from '../../context/TransactionsContext'
import useTotals from '../../hooks/useTotals'
import SummaryCard from './SummaryCard'

// the three cards: income, expense and balance
function SummaryCards() {
  const { transactions } = useTransactions()
  const { income, expense, balance } = useTotals(transactions)

  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
      <SummaryCard label="Total income" amount={income} variant="income" />
      <SummaryCard label="Total expense" amount={expense} variant="expense" />
      {/* on a phone the balance goes first and takes the full width */}
      <SummaryCard
        label="Balance"
        amount={balance}
        variant={balance < 0 ? 'negative' : 'balance'}
        className="order-first col-span-2 md:order-none md:col-span-1"
      />
    </section>
  )
}

export default SummaryCards
