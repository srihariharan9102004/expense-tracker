import { useAppSelector } from '../../store/hooks'
import { selectTotals } from '../../features/transactions/transactionsSelectors'
import SummaryCard from './SummaryCard'

function SummaryCards() {
  const { income, expense, balance } = useAppSelector(selectTotals)

  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
      <SummaryCard label="Total income" amount={income} variant="income" />
      <SummaryCard label="Total expense" amount={expense} variant="expense" />
      <SummaryCard label="Balance"
        amount={balance}
        variant={balance < 0 ? 'negative' : 'balance'} className="order-first col-span-2 md:order-none md:col-span-1"
      />
    </section>
  )
}

export default SummaryCards
