import SummaryCards from '../components/summary/SummaryCards'
import Badge from '../components/badge/Badge'
import PageMessage from '../components/pagemessage/PageMessage'
import { useTransactions } from '../context/TransactionsContext'
import useTotals from '../hooks/useTotals'
import { formatRupees } from '../utils'

function Reports() {
  const { transactions, loading } = useTransactions()
  const { expense, categoryTotals } = useTotals(transactions)

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  // biggest category first, categories with no spending are left out
  const rows = Object.entries(categoryTotals)
    .filter(([, total]) => total > 0)
    .sort((a, b) => b[1] - a[1])

  return (
    <>
      <SummaryCards />

      <section className="rounded-card border border-line bg-white p-4 md:p-7.5">
        <h2 className="mb-4 text-lg font-bold md:mb-5 md:text-2xl">Spending by category</h2>

        {rows.length === 0 ? (
          <p className="py-8 text-center text-muted">No expenses yet</p>
        ) : (
          <ul className="flex flex-col gap-4 md:gap-5.5">
            {rows.map(([category, total]) => {
              // share of the whole expense, used for the width of the bar
              const percent = Math.round((total / expense) * 100)

              return (
                <li key={category}>
                  <div className="mb-2 flex items-center justify-between">
                    <Badge category={category} />
                    <span className="text-base font-bold md:text-lg">{formatRupees(total)}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }}></div>
                  </div>
                  <span className="mt-1.5 block text-xs text-muted md:text-sm">{percent}% of your expenses</span>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </>
  )
}

export default Reports
