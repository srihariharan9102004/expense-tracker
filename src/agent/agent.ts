
import saved from './model.json'
import { tokenize } from './nlp'
import { loadClassifier, predict } from './classifier'
import { expenseCategories, isCategory } from '../data'
import { formatCurrency } from '../utils'
import { validate } from '../validate'
import type { AgentContext, AgentReply, AgentRequest, AgentResult } from '../types/agent'
import type { CategoryFilter } from '../types/filters'
import type { Category, NewTransaction, Totals, Transaction, TransactionType } from '../types/transaction'

const intentModel = loadClassifier(saved.intent)
const categoryModel = loadClassifier(saved.category)

const MIN_CONFIDENCE = 0.5 // below this the agent says "I did not understand"
const WARNING_PERCENT = 90 // warn when this much of the income is used
const INCOME_CATEGORY: Category = 'Salary' // income always goes here
const FALLBACK_CATEGORY: Category = 'Shopping' // used when the model is not sure

// every intent has a handler: it gets the request and gives back a reply (and maybe an action)
type Handler = (request: AgentRequest) => AgentReply

// --------------- small helpers

// first number in the text: "1,200" -> 1200, "2k" -> 2000
function findAmount(text: string): number {
  const match = text.toLowerCase().match(/\d[\d,]*(?:\.\d+)?k?/)
  if (!match) return 0
  let raw = match[0].replace(/,/g, '')
  let times = 1
  if (raw.endsWith('k')) {
    times = 1000
    raw = raw.slice(0, -1)
  }
  return Math.round(Number(raw) * times)
}

// "bills" -> "bill" so plural and singular match
function stem(word: string): string {
  return word.length > 3 && word.endsWith('s') ? word.slice(0, -1) : word
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function sum(list: Transaction[]): number {
  return list.reduce((total, t) => total + t.amount, 0)
}

function totals(transactions: Transaction[]): Totals {
  const income = sum(transactions.filter((t) => t.type === 'income'))
  const expense = sum(transactions.filter((t) => t.type === 'expense'))
  return { income, expense, balance: income - expense }
}

// total spent per category -> [['Food', 850], ['Bills', 1650]]
function spentByCategory(expenses: Transaction[]): [Category, number][] {
  const result = new Map<Category, number>()
  for (const t of expenses) {
    result.set(t.category, (result.get(t.category) ?? 0) + t.amount)
  }
  return [...result.entries()]
}

const FILLER = new Set([
  'i', 'spent', 'spend', 'paid', 'pay', 'bought', 'buy', 'add', 'added', 'expense', 'expenses',
  'income', 'got', 'get', 'received', 'earned', 'earn', 'on', 'for', 'of', 'to', 'a', 'an', 'the',
  'my', 'in', 'at', 'from', 'as', 'rs', 'rupees', 'rupee', 'inr', 'today', 'yesterday', 'just',
  'please', 'pls', 'can', 'you', 'could', 'hey', 'hi', 'ok', 'bro', 'kindly', 'assistant', 'want',
  'tell', 'me', 'note', 'down', 'log', 'record', 'put', 'cost', 'gave', 'used', 'now', 'credited',
  'came', 'money', 'under', 'worth', 'is', 'was', 'new', 'deposit', 'made', 'arrived', 'again',
  '<num>',
])
// the item name is what is left of the sentence after removing filler. "i spent 500 on pizza" -> "pizza"
function itemWords(text: string): string[] {
  return tokenize(text).filter((w) => !FILLER.has(w))
}

// -------------- intent handlers

function addTransaction({ text, transactions }: AgentRequest, type: TransactionType): AgentReply {
  const amount = findAmount(text)
  if (amount <= 0) {
    return { reply: `I understood you want to add something, but I could not find an amount. Try: "spent 500 on lunch".` }
  }

  const words = itemWords(text)

  // "add 300" alone: we cannot know if it is income or expense, so ask
  const typeWords = ['income', 'expense', 'earned', 'received', 'got', 'credited', 'deposit', 'spent', 'spend', 'paid', 'bought', 'buy', 'cost', 'gave', 'used']
  if (words.length === 0 && !tokenize(text).some((w) => typeWords.includes(w))) {
    return { reply: 'Is that an expense or income? Try "spent 300 on lunch" or "got 300 salary".' }
  }

  const title = capitalize(words.join(' ') || (type === 'income' ? 'Income' : 'Expense'))

  // the category model guesses the category from the item name
  let category: Category = INCOME_CATEGORY
  let unsure = false
  if (type === 'expense') {
    const guess = predict(categoryModel, words.join(' '), expenseCategories)
    unsure = words.length === 0 || guess.prob < 0.45
    category = !unsure && isCategory(guess.label) ? guess.label : FALLBACK_CATEGORY
  }

  const date = new Date()
  if (tokenize(text).includes('yesterday')) date.setDate(date.getDate() - 1)
  const data: NewTransaction = { title, amount, type, category, date: date.toLocaleDateString('en-CA') }

  // same rules as the form (title length, amount limit ...), so nothing wrong is saved
  const problems = validate({ ...data, amount: String(data.amount) })
  const firstProblem = Object.values(problems)[0]
  if (firstProblem) {
    return { reply: `I could not add that. ${firstProblem}.` }
  }

  let reply = `Added ${type} ${formatCurrency(amount)} - ${title} (${category}).`
  if (unsure) reply += ` I was not sure about the category, so I used ${FALLBACK_CATEGORY}.`

  // proactive warning when most of the money is used
  if (type === 'expense') {
    const { income, expense } = totals(transactions)
    if (income > 0) {
      const percent = Math.round(((expense + amount) / income) * 100)
      if (percent >= 100) reply += `\nWarning: you have now spent more than your income (${percent}%).`
      else if (percent >= WARNING_PERCENT) {
        reply += `\nWarning: ${percent}% of your money is used. Only ${formatCurrency(income - expense - amount)} is left.`
      }
    }
  }
  return { reply, action: { type: 'add', data } }
}

function deleteTransaction({ text, transactions }: AgentRequest): AgentReply {
  if (transactions.length === 0) return { reply: 'There is nothing to delete.' }

  const tokens = tokenize(text)
  const newest = transactions[0] // the list is newest first
  const wantsLast = tokens.some((w) => ['last', 'latest', 'recent', 'previous', 'undo'].includes(w))

  const skip = new Set([...FILLER, 'delete', 'remove', 'erase', 'cancel', 'drop', 'rid', 'transaction',
    'entry', 'item', 'spending', 'undo', 'one', 'last', 'latest', 'recent', 'previous', 'get'])
  const words = tokens.filter((w) => !skip.has(w)).map(stem)
  const amount = findAmount(text)

  let target: Transaction | undefined
  if (words.length === 0 && !amount) {
    target = wantsLast ? newest : undefined
  } else {
    // score = how many words match the title (+ category, + same amount)
    let bestScore = 0
    for (const t of transactions) {
      const titleWords = tokenize(t.title).map(stem)
      let score = words.filter((w) => titleWords.includes(w)).length
      if (words.includes(stem(t.category.toLowerCase()))) score += 1
      if (amount && t.amount === amount) score += 2
      // ">" keeps the first one on a tie, and the first one is the newest
      if (score > bestScore) {
        bestScore = score
        target = t
      }
    }
  }

  if (!target) return { reply: `I could not find that transaction. Try "delete lunch" or "delete last transaction".` }
  return {
    reply: `Deleted ${target.title} (${formatCurrency(target.amount)}).`,
    action: { type: 'delete', id: target.id },
  }
}

function extremeSpend(kind: 'highest' | 'lowest'): Handler {
  const isBetter = (a: number, b: number): boolean => (kind === 'highest' ? a > b : a < b)

  return ({ transactions }) => {
    const expenses = transactions.filter((t) => t.type === 'expense')
    if (expenses.length === 0) return { reply: 'You have no expenses yet.' }

    const one = expenses.reduce((a, b) => (isBetter(b.amount, a.amount) ? b : a))
    const [category, total] = spentByCategory(expenses).reduce((a, b) => (isBetter(b[1], a[1]) ? b : a))

    const word = kind === 'highest' ? 'biggest' : 'smallest'
    return {
      reply:
        `Your ${word} expense is ${formatCurrency(one.amount)} on ${one.title} (${one.category}).\n` +
        `${kind === 'highest' ? 'Most' : 'Least'} spent category: ${category} (${formatCurrency(total)}).`,
    }
  }
}

function budgetUsage({ transactions }: AgentRequest): AgentReply {
  const { income, expense, balance } = totals(transactions)
  if (income <= 0) return { reply: 'Add some income first, then I can tell how much of it is used.' }

  const percent = Math.round((expense / income) * 100)
  let reply = `You have used ${percent}% of your money (${formatCurrency(expense)} of ${formatCurrency(income)}).`
  if (percent >= 100) reply += `\nWarning: you are over your income by ${formatCurrency(-balance)}.`
  else if (percent >= WARNING_PERCENT) reply += `\nWarning: only ${formatCurrency(balance)} is left. Slow down on spending.`
  else if (percent >= 70) reply += `\nCareful, ${formatCurrency(balance)} is left.`
  else reply += `\nYou are doing fine, ${formatCurrency(balance)} is left.`
  return { reply }
}

function summary({ transactions }: AgentRequest): AgentReply {
  const { income, expense, balance } = totals(transactions)
  return {
    reply: `Income: ${formatCurrency(income)}\nExpense: ${formatCurrency(expense)}\nBalance: ${formatCurrency(balance)}`,
  }
}

function filterList({ text, filters }: AgentRequest): AgentReply {
  const tokens = tokenize(text)
  const wantsAll = tokens.some((w) => ['all', 'everything', 'clear', 'reset'].includes(w))
  if (wantsAll || (tokens.includes('filter') && tokens.includes('remove'))) {
    return { reply: 'Showing all transactions.', action: { type: 'filter', value: 'All' } }
  }
  if (tokens.includes('salary') || tokens.includes('income')) {
    return { reply: `The filter buttons only cover ${filters.slice(1).join(', ')} and All.` }
  }
  // the name of a filter button, or an item the category model knows ("petrol" -> Travel)
  let value: CategoryFilter | undefined = filters.find((f) => f !== 'All' && tokens.map(stem).includes(stem(f.toLowerCase())))
  if (!value) {
    const words = tokens.filter((w) => !['show', 'me', 'only', 'filter', 'by', 'list', 'display', 'view', 'go', 'see', 'transactions', 'expenses', 'spending', 'the', 'my', 'to', 'please'].includes(w))
    const guess = predict(categoryModel, words.join(' '), expenseCategories)
    if (words.length > 0 && guess.prob >= 0.6 && isCategory(guess.label)) value = guess.label
  }
  if (!value) return { reply: `Which one? Try "show food" - I can filter ${filters.join(', ')}.` }
  return { reply: `Showing only ${value} transactions.`, action: { type: 'filter', value } }
}

function greeting({ text }: AgentRequest): AgentReply {
  const tokens = tokenize(text)
  if (tokens.includes('thanks') || tokens.includes('thank')) return { reply: 'You are welcome!' }
  if (tokens.includes('bye') || tokens.includes('see')) return { reply: 'Bye! Keep tracking your money.' }
  return { reply: 'Hi! Tell me what you spent, or ask about your highest spend, your balance or how much money is used. Type "help" for examples.' }
}

function help(): AgentReply {
  return {
    reply:
      'I understand things like:\n' +
      '- spent 500 on pizza\n' +
      '- got 20000 salary\n' +
      '- delete lunch / delete last transaction\n' +
      '- highest spend / lowest spend\n' +
      '- how much money is used?\n' +
      '- what is my balance?\n' +
      '- show food / show all',
  }
}

// the model gives the name of the intent as text. "other" has no handler on purpose.
const HANDLERS: Partial<Record<string, Handler>> = {
  add_expense: (request) => addTransaction(request, 'expense'),
  add_income: (request) => addTransaction(request, 'income'), delete: deleteTransaction,highest: extremeSpend('highest'), lowest: extremeSpend('lowest'),
  budget_usage: budgetUsage,summary,filter: filterList,
  greeting,help,
}

const NOT_UNDERSTOOD =
  'Puriyaramari Solunga Or else Type "help" to see what I can do.'

// ---------------------------------------------------------------- the one function the app calls
export function runAgent(text: string, context: AgentContext): AgentResult {
  const guess = predict(intentModel, text)
  const percent = Math.round(guess.prob * 100)
  const handler = HANDLERS[guess.label]

  // "other" = the model is sure this is not about money
  if (!handler) {
    return { reply: NOT_UNDERSTOOD, debug: `${guess.label} ${percent}% (not about money)` }
  }
  // the model is unsure -> do nothing, never guess with the user's money
  if (guess.prob < MIN_CONFIDENCE) {
    return { reply: NOT_UNDERSTOOD, debug: `not sure (best guess: ${guess.label} ${percent}%)` }
  }
  // "add 300" could be income or expense. Ask instead of guessing.
  if ((guess.label === 'add_expense' || guess.label === 'add_income') && guess.prob < 0.8) {
    return {
      reply: 'Is that an expense or income? Try "spent 300 on lunch" or "got 300 salary".',
      debug: `unsure: ${guess.label} ${percent}%`,
    }
  }
  return { ...handler({ text, ...context }), debug: `${guess.label} ${percent}%` }
}
