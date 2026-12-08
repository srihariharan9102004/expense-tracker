import type { Category } from '../../types/transaction'

// the small coloured label with the category name
const colors: Record<Category, string> = {
  Food: 'bg-food-bg text-food-text',
  Travel: 'bg-travel-bg text-travel-text',
  Bills: 'bg-bills-bg text-bills-text',
  Shopping: 'bg-expense-soft text-expense',
  Salary: 'bg-income-soft text-income',
}

interface BadgeProps {
  category: Category
  className?: string
}

function Badge({ category, className = '' }: BadgeProps) {
  const color = colors[category]

  return (
    <span className={`rounded-full px-3 py-0.5 text-xs font-medium md:px-3.5 md:text-sm ${color} ${className}`}>
      {category}
    </span>
  )
}

export default Badge
