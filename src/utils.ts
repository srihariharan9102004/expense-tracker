// small helpers used in more than one component

// "₹12,300" and "₹12.50": whole amounts show no decimals, other amounts show two
const wholeFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
const decimalFormat = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })

export function formatCurrency(amount: number): string {
  return Number.isInteger(amount) ? wholeFormat.format(amount) : decimalFormat.format(amount)
}

// "2026-11-09" -> "09 Nov 2026"
export function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

// today's date as "YYYY-MM-DD" (what <input type="date"> needs)
export function getToday(): string {
  return new Date().toLocaleDateString('en-CA')
}

// current month for the header, e.g. "November 2026"
export function getMonthLabel(): string {
  return new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
}

// "2026-11" -> "November 2026"
export function formatMonth(monthKey: string): string {
  return new Date(monthKey + '-01T00:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
}
