import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setCategory, setType, selectCategoryFilter, selectTypeFilter } from '../../features/filters/filtersSlice'
import { categoryFilters, typeFilters } from '../../data'

interface ChipProps {
  label: string
  isActive: boolean
  onClick: () => void
}

// one round button
function Chip({ label, isActive, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-sm md:px-3.5 md:py-2 md:text-base ${
        isActive ? 'border-brand bg-brand text-white' : 'border-field bg-filter'
      }`} > {label} </button>
  )
}
const rowStyle = '-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:gap-3 md:overflow-visible'

function FilterBar() {
  const dispatch = useAppDispatch()
  const category = useAppSelector(selectCategoryFilter)
  const type = useAppSelector(selectTypeFilter)

  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <div>
        <p className="mb-1.5 text-xs text-muted md:text-sm">Category</p>
        <div role="group" aria-label="Category" className={rowStyle}>
          {categoryFilters.map((name) => (
            <Chip
              key={name} label={name}
              isActive={name === category}
              onClick={() => dispatch(setCategory(name))} /> ))}
        </div></div>

      <div>
        <p className="mb-1.5 text-xs text-muted md:text-sm">Type</p>
        <div role="group" aria-label="Type" className={rowStyle}>
          {typeFilters.map((t) => (
            <Chip
              key={t.value} label={t.label}
              isActive={t.value === type}
              onClick={() => dispatch(setType(t.value))}/>))}
        </div>
      </div> </div>
  )
}

export default FilterBar
