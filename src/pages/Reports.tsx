import SummaryCards from '../components/summary/SummaryCards'
import Badge from '../components/badge/Badge'
import PageMessage from '../components/pagemessage/PageMessage'
import {
  selectTotals,
  selectCategoryTotals,
  selectMonthlyTotals,
  selectIsLoading,
} from '../features/transactions/transactionsSelectors'
import { categories } from '../data'
import { useAppSelector } from '../store/hooks'
import { formatCurrency, formatMonth } from '../utils'

function Reports() {
  const { expense } = useAppSelector(selectTotals)
  const categoryTotals = useAppSelector(selectCategoryTotals)
  const monthlyTotals = useAppSelector(selectMonthlyTotals)
  const loading = useAppSelector(selectIsLoading)

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  // biggest category first, categories with no spending are left out
  const rows = categories
    .map((category) => ({ category, total: categoryTotals[category] }))
    .filter((row) => row.total > 0)
    .sort((a, b) => b.total - a.total)

  return (
    <>
      <SummaryCards />

      <section className="rounded-card border border-line bg-white p-4 md:p-7.5">
        <h2 className="mb-4 text-lg font-bold md:mb-5 md:text-2xl">Spending by category</h2>

        {rows.length === 0 ? (
          <p className="py-8 text-center text-muted">No expenses yet</p>
        ) : (
          <ul className="flex flex-col gap-4 md:gap-5.5">
            {rows.map(({ category, total }) => {
              // share of the whole expense, used for the width of the bar
              const percent = Math.round((total / expense) * 100)

              return (
                <li key={category}>
                  <div className="mb-2 flex items-center justify-between">
                    <Badge category={category} />
                    <span className="text-base font-bold md:text-lg">{formatCurrency(total)}</span>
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

      <section className="rounded-card border border-line bg-white p-4 md:p-7.5">
        <h2 className="mb-2 text-lg font-bold md:mb-3 md:text-2xl">Monthly totals</h2>

        {monthlyTotals.length === 0 ? (
          <p className="py-8 text-center text-muted">No transactions yet</p>
        ) : (
          <ul>
            {monthlyTotals.map((m) => (
         <li key={m.month} className="border-b border-line py-3 last:border-b-0 md:py-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium md:text-lg">{formatMonth(m.month)}</span>
                  <span className={`text-base font-bold md:text-xl ${m.balance < 0 ? 'text-expense' : 'text-ink'}`}>
                    {formatCurrency(m.balance)}
         </span>
                </div>
                <p className="mt-1 text-xs text-muted md:text-sm">
                  Income <span className="font-medium text-income">{formatCurrency(m.income)}</span>
                  {' · '}
                  Expense <span className="font-medium text-expense">{formatCurrency(m.expense)}</span>
                </p>
              </li>
     ))}
          </ul>
        )}
      </section>
    </>
  )
}

export default Reports
