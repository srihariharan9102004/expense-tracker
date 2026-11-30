// the small coloured label with the category name
const colors = {
  Food: 'bg-food-bg text-food-text',
  Travel: 'bg-travel-bg text-travel-text',
  Bills: 'bg-bills-bg text-bills-text',
  Shopping: 'bg-expense-soft text-expense',
  Salary: 'bg-income-soft text-income',
}

function Badge({ category, className = '' }) {
  const color = colors[category] ?? 'bg-line text-muted' // for a category we do not know

  return (
    <span className={`rounded-full px-3 py-0.5 text-xs font-medium md:px-3.5 md:text-sm ${color} ${className}`}>
      {category}
    </span>
  )
}

export default Badge
