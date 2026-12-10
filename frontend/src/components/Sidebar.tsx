
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  CircleHelp,
  LogOut,
  Landmark
} from 'lucide-react'

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#111827] border-r border-slate-800 flex flex-col p-5">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-emerald-500 p-2 rounded-xl">
          <Landmark size={24} className="text-white" />
        </div>

        <h1 className="text-xl font-bold text-white">
          Finan<span className="text-emerald-400">Track</span>
        </h1>
      </div>

      {/* Navegação */}
      <nav className="flex flex-col gap-2">

        <button className="flex items-center gap-3 p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white">
          <ArrowLeftRight size={20} />
          Transações
        </button>

        <button className="flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white">
          <Wallet size={20} />
          Contas
        </button>

        <button className="flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white">
          <ChartNoAxesCombined size={20} />
          Relatórios
        </button>

      </nav>

      {/* Configurações */}
      <div className="mt-auto flex flex-col gap-2">

        <button className="flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white">
          <Settings size={20} />
          Configurações
        </button>

        <button className="flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white">
          <CircleHelp size={20} />
          Ajuda
        </button>

        <div className="border-t border-slate-800 my-3" />

        <button className="flex items-center gap-3 p-3 rounded-lg text-red-400 hover:bg-red-500/10">
          <LogOut size={20} />
          Sair
        </button>

      </div>

    </aside>
  )
}

export default Sidebar
