import { Link } from 'react-router-dom'
import Badge from '../badge/Badge'
import { useDispatch } from 'react-redux'
import { deleteTransaction } from '../../features/transactions/transactionsSlice'
import { formatRupees, formatDate } from '../../utils'

function TransactionItem({ id, title, category, date, amount, type }) {
  const dispatch = useDispatch()
  const isIncome = type === 'income'

  return (
    <li className="flex items-center gap-2 border-b border-line py-3 last:border-b-0 md:gap-4 md:px-1.5 md:py-4.5">
      <div className="min-w-0 flex-1">
        <p className="flex flex-col items-start gap-x-2.5 gap-y-1 text-sm font-medium md:flex-row md:flex-wrap md:items-center md:text-lg">
          <Link to={`/transactions/${id}`} className="hover:underline">{title}</Link>
          {/* the badge is hidden on a phone, like in the mobile design */}
          <Badge category={category} className="hidden md:inline-block" />
        </p>
        <p className="mt-0.5 text-xs text-muted md:text-base">
          {formatDate(date)}
          {/* the badge is hidden on a phone, so the category goes here instead */}
          <span className="md:hidden"> · {category}</span>
        </p>
      </div>

      <p className={`text-base font-bold whitespace-nowrap md:text-2xl ${isIncome ? 'text-income' : 'text-expense'}`}>
        {isIncome ? '+' : '–'} {formatRupees(amount)}
      </p>

      <button
        type="button"
        className="cursor-pointer px-2 py-1.5 text-base font-semibold text-muted hover:text-expense md:px-2.5 md:text-lg"
        aria-label={`Delete ${title}`}
        onClick={() => dispatch(deleteTransaction(id))}
      >
        X
      </button>
    </li>
  )
}

export default TransactionItem
