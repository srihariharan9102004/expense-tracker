import { formatCurrency } from '../../utils'

type CardVariant = 'income' | 'expense' | 'balance' | 'negative'

interface CardStyle {
  card: string
  label: string
  amount: string
}

// colours for each kind of card
const styles: Record<CardVariant, CardStyle> = {
  income: { card: 'border-line bg-white', label: 'text-muted', amount: 'text-income text-xl' },
  expense: { card: 'border-line bg-white', label: 'text-muted', amount: 'text-expense text-xl' },
  balance: { card: 'border-brand bg-brand', label: 'text-white/80', amount: 'text-white text-3xl' },
  negative: { card: 'border-expense bg-expense', label: 'text-white/80', amount: 'text-white text-3xl' },
}

interface SummaryCardProps {
  label: string
  amount: number
  variant: CardVariant
  className?: string
}

function SummaryCard({ label, amount, variant, className = '' }: SummaryCardProps) {
  const style = styles[variant]

  return (
    <article className={`rounded-card border p-4 md:p-8.5 ${style.card} ${className}`}>
      <p className={`text-sm md:text-base ${style.label}`}>{label}</p>
      <p className={`mt-1 leading-none font-semibold break-words md:mt-0 md:text-4xl ${style.amount}`}>{formatCurrency(amount)}</p>
    </article>
  )
}

export default SummaryCard
