import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/header/Header'
import AgentChat from './components/agent/AgentChat'
import Home from './pages/Home'
import Transactions from './pages/Transactions'
import TransactionDetail from './pages/TransactionDetail'
import AddTransaction from './pages/AddTransaction'
import Reports from './pages/Reports'
import NotFound from './pages/NotFound'
import { fetchTransactions } from './features/transactions/transactionsSlice'
import { selectError } from './features/transactions/transactionsSelectors'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { getMonthLabel } from './utils'

function App() {
  const dispatch = useAppDispatch()
  const error = useAppSelector(selectError)

  // load the list from the API when the app starts
  useEffect(() => {
    dispatch(fetchTransactions())
  }, [dispatch])

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="Expense" accent="Tracker" month={getMonthLabel()} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 pt-4 pb-24 md:gap-10 md:px-8 md:pt-10 md:pb-6">
        {error && (
          <p className="rounded-field border border-expense bg-expense-soft px-4 py-3 text-sm text-expense md:text-base">
            {error}
          </p>
        )}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/transactions/:id" element={<TransactionDetail />} />
          <Route path="/add" element={<AddTransaction />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* the AI assistant stays on every page */}
      <AgentChat />
    </div>
  )
}

export default App
