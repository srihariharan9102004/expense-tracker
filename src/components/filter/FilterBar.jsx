import { useTransactions } from '../../context/TransactionsContext'
import { filters } from '../../data'

function FilterBar() {
  const { filter, setFilter } = useTransactions()

  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:gap-3 md:overflow-visible">
      {filters.map((name) => {
        const isActive = name === filter

        return (
          <button
            key={name}
            type="button"
            aria-pressed={isActive}
            onClick={() => setFilter(name)}
            className={`shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-sm md:px-3.5 md:py-2 md:text-base ${
              isActive ? 'border-brand bg-brand text-white' : 'border-field bg-filter'
            }`}
          >
            {name}
          </button>
        )
      })}
    </div>
  )
}

export default FilterBar
