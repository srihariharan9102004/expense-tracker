import FilterBar from '../filter/FilterBar'
import TransactionItem from '../transactitem/TransactionItem'

// shows the list it is given (the page decides which transactions to show)
function TransactionList({ transactions }) {
  return (
    <section className="flex flex-col gap-4 rounded-card border border-line bg-white p-4 md:gap-6 md:p-8.5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-semibold md:text-2xl">Transactions</h2>
        <span className="text-sm whitespace-nowrap text-muted md:text-base">{transactions.length} transactions</span>
      </div>

      <FilterBar />

      {transactions.length === 0 ? (
        <p className="py-8 text-center text-muted">No transactions yet</p>
      ) : (
        <ul>
          {transactions.map((t) => (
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
    </section>
  )
}

export default TransactionList
