import {
  ChartLineIcon,
  CircleDollarSignIcon,
  PlayCircleIcon,
  UserIcon,
} from 'lucide-react'
import React, { useState } from 'react'

const DashBoard = () => {
  const currency = import.meta.env.VITE_CURRENCY || '₹'

  const [dashboardData] = useState({
    totalBookings: 1240,
    totalRevenue: 845000,
    activeShows: [1, 2, 3, 4, 5],
    totalUser: 560,
  })

  /* ---------------- CALCULATOR STATE ---------------- */
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(null)

  const calculate = (type) => {
    const a = Number(num1)
    const b = Number(num2)

    if (isNaN(a) || isNaN(b)) return setResult('Invalid')

    switch (type) {
      case '+':
        setResult(a + b)
        break
      case '-':
        setResult(a - b)
        break
      case '*':
        setResult(a * b)
        break
      case '/':
        setResult(b !== 0 ? a / b : '∞')
        break
      default:
        break
    }
  }

  const dashboardCards = [
    {
      title: 'Total Bookings',
      value: dashboardData.totalBookings,
      icon: ChartLineIcon,
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Total Revenue',
      value: `${currency} ${dashboardData.totalRevenue.toLocaleString()}`,
      icon: CircleDollarSignIcon,
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Active Shows',
      value: dashboardData.activeShows.length,
      icon: PlayCircleIcon,
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Total Users',
      value: dashboardData.totalUser,
      icon: UserIcon,
      gradient: 'from-amber-500 to-orange-500',
    },
  ]

  return (
    <div className="text-white md:ml-16">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-400 mt-1">Overview of your admin panel</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-6">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6"
          >
            <div
              className={`absolute inset-0 opacity-20 bg-gradient-to-br ${card.gradient}`}
            />
            <div className="relative z-10 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-400">{card.title}</p>
                <h2 className="text-2xl font-bold mt-2">{card.value}</h2>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.gradient}`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-10">

        {/* 🧮 Calculator */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Calculator</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="number"
              placeholder="First number"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              className="bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white outline-none"
            />
            <input
              type="number"
              placeholder="Second number"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              className="bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white outline-none"
            />
            <div className="bg-black/30 border border-white/10 rounded-lg px-4 py-2 flex items-center">
              Result:&nbsp;
              <span className="font-bold text-primary">
                {result !== null ? result : '--'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {['+', '-', '*', '/'].map((op) => (
              <button
                key={op}
                onClick={() => calculate(op)}
                className="px-5 py-2 rounded-lg bg-primary/20 hover:bg-primary/40 transition text-white"
              >
                {op}
              </button>
            ))}
            <button
              onClick={() => {
                setNum1('')
                setNum2('')
                setResult(null)
              }}
              className="px-5 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 transition"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Summary</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>🎬 Active Shows: {dashboardData.activeShows.length}</li>
            <li>👥 Total Users: {dashboardData.totalUser}</li>
            <li>💰 Revenue Generated</li>
            <li>📊 Booking Growth Stable</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default DashBoard
