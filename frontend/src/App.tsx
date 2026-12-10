import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="flex min-h-screen bg-[#0B1120]">
      <Sidebar />

      <main className="min-w-0 flex-1 p-8">
        <Dashboard />
      </main>
    </div>
  )
}

export default App