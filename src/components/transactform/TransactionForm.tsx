import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useAppSelector } from '../../store/hooks'
import { selectTotals, selectIsLoading } from '../../features/transactions/transactionsSelectors'
import { categories, isCategory } from '../../data'
import { validate } from '../../validate'
import { getToday } from '../../utils'
import type { FormErrors, FormValues } from '../../types/form'
import type { NewTransaction } from '../../types/transaction'

// a blank form. Type and category start empty so the "required" errors can show.
function getEmptyForm(): FormValues {
  return { title: '', amount: '', type: '', category: '', date: getToday() }}
const inputStyle =
  'h-11 w-full rounded-field border bg-input px-3 text-base md:h-11.5 md:px-4.5 placeholder:text-placeholder focus:outline-2 focus:outline-offset-1 focus:outline-brand'

// the red message under a field (shows nothing when there is no message)
function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null
  return (
    <p id={id} className="text-xs text-expense md:text-sm">
      {message}
    </p>
  )
}

interface TransactionFormProps {
  // saves the transaction, and says true if it worked
  onAdd: (data: NewTransaction) => Promise<boolean>
}

function TransactionForm({ onAdd }: TransactionFormProps) {
  const { balance } = useAppSelector(selectTotals)
  const loading = useAppSelector(selectIsLoading)

  const [form, setForm] = useState<FormValues>(getEmptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [saving, setSaving] = useState(false)

  function borderFor(name: keyof FormValues): string {
    return errors[name] ? 'border-expense' : 'border-field'
  }

  const amountNumber = Number(form.amount)
  const makesBalanceNegative =
    !loading && form.type === 'expense' && amountNumber > 0 && amountNumber > balance

  // K is the name of one field, so the value must have the type of that field
  function updateField<K extends keyof FormValues>(name: K, value: FormValues[K]) {
    setForm({ ...form, [name]: value })

    // typing removes the old error of that field. It is checked again on blur and on submit.
    const newErrors: FormErrors = { ...errors, [name]: undefined }
    if (name === 'type') {
      newErrors.category = undefined // the category error depends on the type
    }
    setErrors(newErrors)
  }

  // the select gives plain text, so we check it is a real category before we use it
  function handleCategoryChange(e: ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value
    if (value === '' || isCategory(value)) {
      updateField('category', value)
    }
  }

  // when the user leaves a field, check only that field
  function checkField(name: keyof FormValues) {
    setErrors({ ...errors, [name]: validate(form)[name] })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // validate BEFORE calling the API, so nothing wrong is saved
    const newErrors = validate(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }
    if (form.type === '' || form.category === '') {
      return
    }

    setSaving(true)
    const saved = await onAdd({
      title: form.title.trim(),
      amount: Number(form.amount), // the text becomes a real number before it is saved
      type: form.type,
      category: form.category,
      date: form.date,
    })
    setSaving(false)

    // clear the form and the errors only when the save worked
    if (saved) {
      setForm(getEmptyForm())
      setErrors({})
    }
  }
  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-3.5 rounded-card border border-line bg-white p-4 md:gap-4 md:p-6" >
      <h2 className="text-xl font-semibold md:text-2xl">Add transaction</h2>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="title" className="text-sm text-muted md:text-base">Title</label>
        <input
          id="title" name="title"
          type="text"
          placeholder="e.g. Lunch"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          onBlur={() => checkField('title')}
          aria-invalid={Boolean(errors.title)}
          aria-describedby="title-error"
          className={`${inputStyle} ${borderFor('title')}`} />
        <FieldError id="title-error" message={errors.title} />
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="amount" className="text-sm text-muted md:text-base">Amount (₹)</label>
        <input
          id="amount"  name="amount"
          type="text" inputMode="decimal"
          placeholder="0"
          value={form.amount}
          onChange={(e) => updateField('amount', e.target.value)}
          onBlur={() => checkField('amount')}
          aria-invalid={Boolean(errors.amount)}
          aria-describedby="amount-error"
          className={`${inputStyle} ${borderFor('amount')}`}/>
        <FieldError id="amount-error" message={errors.amount} />
        {!errors.amount && makesBalanceNegative && (
          <p className="text-xs text-amber-700 md:text-sm">This will make your balance negative</p>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="text-sm text-muted md:text-base">Type</span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={form.type === 'income'}
            onClick={() => updateField('type', 'income')}
            className={`h-10 cursor-pointer rounded-field border text-sm md:text-base ${
              form.type === 'income' ? 'border-income bg-income-soft text-income' : `bg-white ${borderFor('type')}`
            }`} > Income</button>
          <button
            type="button"
            aria-pressed={form.type === 'expense'}
            onClick={() => updateField('type', 'expense')}
            className={`h-10 cursor-pointer rounded-field border text-sm md:text-base ${
              form.type === 'expense' ? 'border-expense bg-expense-soft text-expense' : `bg-white ${borderFor('type')}`
            }`}> Expense</button>
        </div>
        <FieldError id="type-error" message={errors.type} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="category" className="text-sm text-muted md:text-base">Category</label>
          <select
            id="category" name="category"
            value={form.category}
            onChange={handleCategoryChange}
            onBlur={() => checkField('category')}
            aria-invalid={Boolean(errors.category)}
            aria-describedby="category-error"
            className={`${inputStyle} ${borderFor('category')}`}>
            <option value="">Select</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <FieldError id="category-error" message={errors.category} />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="date" className="text-sm text-muted md:text-base">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={(e) => updateField('date', e.target.value)}
            onBlur={() => checkField('date')}
            aria-invalid={Boolean(errors.date)}
            aria-describedby="date-error"
            className={`${inputStyle} ${borderFor('date')}`}/>
          <FieldError id="date-error" message={errors.date} />
        </div>
      </div>

      <button
        type="submit" disabled={saving}
        className="h-11 cursor-pointer rounded-field bg-brand text-base font-medium text-white disabled:cursor-not-allowed disabled:opacity-60 md:text-lg">
        {saving ? 'Saving...' : 'Add Transaction'}</button>
    </form>
  )
}

export default TransactionForm
