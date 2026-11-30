import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { runAgent } from '../../agent/agent'
import { addTransaction, deleteTransaction } from '../../features/transactions/transactionsSlice'
import { selectAllTransactions } from '../../features/transactions/transactionsSelectors'
import { setCategory, clearFilters } from '../../features/filters/filtersSlice'
import { categoryFilters } from '../../data'

const EXAMPLES = ['Spent 300 on pizza', 'Highest spend', 'How much money used?', 'Delete lunch']

const WELCOME = {
  from: 'bot',
  text: 'Hi, I am your expense assistant. Tell me what you spent, or ask about your money.',
}

function AgentChat() {
  const dispatch = useDispatch()
  const transactions = useSelector(selectAllTransactions)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([WELCOME])
  const listRef = useRef(null)

  // keep the newest message in view
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, open])

  function send(text) {
    const clean = text.trim()
    if (clean === '') return

    // 1. the trained model works out what to do
    const result = runAgent(clean, { transactions, filters: categoryFilters })

    // 2. do the action by dispatching to the store
    const action = result.action
    if (action && action.type === 'add') dispatch(addTransaction(action.data))
    if (action && action.type === 'delete') dispatch(deleteTransaction(action.id))
    if (action && action.type === 'filter') {
      dispatch(action.value === 'All' ? clearFilters() : setCategory(action.value))
      navigate('/transactions') // the filter is shown on the list page
    }

    // 3. show the conversation
    setMessages([
      ...messages,
      { from: 'user', text: clean },
      { from: 'bot', text: result.reply, debug: result.debug },
    ])
    setInput('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="fixed right-3 bottom-20 z-50 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {open && (
        <section
          aria-label="Expense assistant"
          className="flex h-[min(520px,60vh)] w-[calc(100vw-24px)] md:h-[min(520px,70vh)] flex-col overflow-hidden rounded-card border border-line bg-white shadow-2xl md:w-90"
        >
          <header className="flex items-center justify-between bg-brand px-4.5 py-3.5 text-white">
            <div>
              <h3 className="text-base font-bold">
                Expense <span className="text-accent">Assistant</span>
              </h3>
              <p className="text-xs opacity-75">Runs on a model trained from scratch</p>
            </div>
            <button
              type="button"
              className="cursor-pointer px-2 py-1 text-lg font-semibold"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              X
            </button>
          </header>

          <div ref={listRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-page p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                  m.from === 'bot'
                    ? 'self-start rounded-bl-sm border border-line bg-white'
                    : 'self-end rounded-br-sm bg-brand text-white'
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>
                {m.debug && <p className="mt-1.5 text-xs text-muted">{m.debug}</p>}
              </div>
            ))}
          </div>

          <div className="flex gap-2 overflow-x-auto px-4 pt-2.5">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                className="shrink-0 cursor-pointer rounded-full border border-field bg-white px-3 py-1.5 text-xs hover:border-brand"
                onClick={() => send(example)}
              >
                {example}
              </button>
            ))}
          </div>

          <form className="flex gap-2 px-4 pt-3 pb-4" onSubmit={handleSubmit}>
            <input
              className="h-11 min-w-0 flex-1 rounded-field border border-field px-3.5 focus:outline-2 focus:outline-offset-1 focus:outline-brand"
              type="text"
              placeholder="e.g. spent 500 on lunch"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="cursor-pointer rounded-field bg-accent px-4.5 font-semibold">
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="size-12 cursor-pointer rounded-full bg-brand text-xs font-semibold text-white shadow-lg shadow-brand/35 hover:bg-brand/90 md:h-auto md:w-auto md:px-6.5 md:py-3.5 md:text-base"
        onClick={() => setOpen(!open)}
      >
        {open ? (
          'Close'
        ) : (
          <>
            <span className="text-sm md:hidden">AI</span>
            <span className="hidden md:inline">Ask AI</span>
          </>
        )}
      </button>
    </div>
  )
}

export default AgentChat
