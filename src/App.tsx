import { useEffect } from 'react'
import { BalanceTrendChart } from './components/BalanceTrendChart'
import { Header } from './components/Header'
import { InsightsPanel } from './components/InsightsPanel'
import { SpendingBreakdownChart } from './components/SpendingBreakdownChart'
import { SummaryCards } from './components/SummaryCards'
import { TransactionsPanel } from './components/TransactionsPanel'
import { useFinanceStore } from './store/useFinanceStore'

function DarkModeSync() {
  const darkMode = useFinanceStore((s) => s.darkMode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  useEffect(() => {
    const unsub = useFinanceStore.persist.onFinishHydration(() => {
      document.documentElement.classList.toggle(
        'dark',
        useFinanceStore.getState().darkMode,
      )
    })
    return () => {
      unsub?.()
    }
  }, [])

  return null
}

export default function App() {
  return (
    <>
      <DarkModeSync />
      <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Header />

        <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
          <SummaryCards />

          <div className="grid min-w-0 gap-6 lg:grid-cols-2">
            <BalanceTrendChart />
            <SpendingBreakdownChart />
          </div>

          <InsightsPanel />

          <TransactionsPanel />
        </main>

        <footer className="border-t border-slate-200/80 py-8 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
          FinanceTracker demo
        </footer>
      </div>
    </>
  )
}
