
import type { ReactNode } from 'react'

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  CalendarDays,
  ChartNoAxesCombined,
  ChartPie
} from 'lucide-react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const monthlyData = [
  { month: 'Jan', receitas: 4000, despesas: 2400 },
  { month: 'Fev', receitas: 5000, despesas: 3200 },
  { month: 'Mar', receitas: 4500, despesas: 2100 },
  { month: 'Abr', receitas: 6000, despesas: 3500 },
  { month: 'Mai', receitas: 5200, despesas: 2150 },
  { month: 'Jun', receitas: 7000, despesas: 3000 }
]

const expensesData = [
  { name: 'Moradia', value: 900 },
  { name: 'Alimentação', value: 600 },
  { name: 'Transporte', value: 300 },
  { name: 'Lazer', value: 200 },
  { name: 'Outros', value: 150 }
]

const COLORS = [
  '#10B981',
  '#3B82F6',
  '#8B5CF6',
  '#F59E0B',
  '#F87171'
]

const currency = (value: number) =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

interface StatCardProps {
  title: string
  value: string
  description: string
  icon: ReactNode
  color: string
  background: string
}

function StatCard({
  title,
  value,
  description,
  icon,
  color,
  background
}: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-card-header">
        <div
          className="stat-icon"
          style={{ color, backgroundColor: background }}
        >
          {icon}
        </div>

        <span className="stat-title">{title}</span>
      </div>

      <strong className="stat-value">{value}</strong>

      <p className="stat-description">{description}</p>
    </article>
  )
}

function Dashboard() {
  const totalExpenses = expensesData.reduce(
    (total, item) => total + item.value,
    0
  )

  return (
    <div className="dashboard-page">

      {/* Cabeçalho */}
      <header className="dashboard-header">
        <div>
          <div className="dashboard-eyebrow">
            <span className="status-dot" />
            Visão geral
          </div>

          <h1>Dashboard</h1>

          <p>
            Acompanhe sua vida financeira em um só lugar.
          </p>
        </div>

        <div className="period-badge">
          <CalendarDays size={18} />
          Últimos 6 meses
        </div>
      </header>

      {/* Indicadores financeiros */}
      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Resumo financeiro</h2>
          <span>Dados demonstrativos</span>
        </div>

        <div className="stats-grid">
          <StatCard
            title="Saldo total"
            value="R$ 8.450,00"
            description="Saldo disponível"
            icon={<Wallet size={22} />}
            color="#34D399"
            background="rgba(16, 185, 129, 0.12)"
          />

          <StatCard
            title="Receitas"
            value="R$ 5.200,00"
            description="Entradas deste mês"
            icon={<TrendingUp size={22} />}
            color="#60A5FA"
            background="rgba(59, 130, 246, 0.12)"
          />

          <StatCard
            title="Despesas"
            value="R$ 2.150,00"
            description="Saídas deste mês"
            icon={<TrendingDown size={22} />}
            color="#FB7185"
            background="rgba(244, 63, 94, 0.12)"
          />

          <StatCard
            title="Economia"
            value="58,6%"
            description="Percentual das receitas"
            icon={<PiggyBank size={22} />}
            color="#C084FC"
            background="rgba(168, 85, 247, 0.12)"
          />
        </div>
      </section>

      {/* Gráficos */}
      <section className="charts-grid">

        <article className="chart-panel">
          <div className="chart-heading">
            <div>
              <div className="chart-title">
                <ChartNoAxesCombined size={20} />
                <h2>Receitas x Despesas</h2>
              </div>

              <p>Comparativo financeiro mensal</p>
            </div>

            <span className="chart-period">
              Janeiro — Junho
            </span>
          </div>

          <div className="bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                barGap={6}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#263449"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  tickFormatter={(value) => `${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => currency(Number(value))}
                  contentStyle={{
                    backgroundColor: '#111C2D',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#F8FAFC'
                  }}
                />

                <Bar
                  dataKey="receitas"
                  name="Receitas"
                  fill="#10B981"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={30}
                />

                <Bar
                  dataKey="despesas"
                  name="Despesas"
                  fill="#F87171"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-legend">
            <span>
              <i style={{ backgroundColor: '#10B981' }} />
              Receitas
            </span>

            <span>
              <i style={{ backgroundColor: '#F87171' }} />
              Despesas
            </span>
          </div>
        </article>

        <article className="chart-panel">
          <div className="chart-heading">
            <div>
              <div className="chart-title">
                <ChartPie size={20} />
                <h2>Despesas por categoria</h2>
              </div>

              <p>Distribuição dos seus gastos</p>
            </div>
          </div>

          <div className="donut-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expensesData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  stroke="none"
                >
                  {expensesData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => currency(Number(value))}
                  contentStyle={{
                    backgroundColor: '#111C2D',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#F8FAFC'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="donut-center">
              <span>Total gasto</span>
              <strong>{currency(totalExpenses)}</strong>
            </div>
          </div>

          <div className="category-list">
            {expensesData.map((expense, index) => {
              const percentage =
                totalExpenses > 0
                  ? (expense.value / totalExpenses) * 100
                  : 0

              return (
                <div className="category-row" key={expense.name}>
                  <div className="category-info">
                    <span>
                      <i
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      {expense.name}
                    </span>

                    <strong>
                      {percentage.toFixed(1).replace('.', ',')}%
                    </strong>
                  </div>

                  <div className="category-track">
                    <div
                      className="category-progress"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: COLORS[index]
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </article>

      </section>
    </div>
  )
}

export default Dashboard
