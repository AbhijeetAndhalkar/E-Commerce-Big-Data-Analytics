import { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [uploading, setUploading] = useState(false)

  const fetchDashboardData = () => {
    setLoading(true)
    fetch('http://127.0.0.1:8000/api/dashboard')
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`)
        return res.json()
      })
      .then(json => {
        setData(json)
        setLoading(false)
        setError(null)
      })
      .catch(err => {
        console.error("Fetch error:", err)
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('http://127.0.0.1:8000/api/upload', {
        method: 'POST',
        body: formData,
      })
      if (!res.ok) throw new Error(`Server responded with ${res.status}`)
      
      // Target file successfully swapped, refresh the dashboard UI
      fetchDashboardData()
    } catch (err) {
      alert("Failed to process uploaded file: " + err.message)
    } finally {
      setUploading(false)
      event.target.value = '' // reset input
    }
  }

  // --- Loading State ---
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-2xl font-bold text-cyan-400 animate-pulse">
          Loading Big Data Pipeline...
        </p>
      </div>
    )
  }

  // --- Error State ---
  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="bg-red-900/30 border border-red-500 text-red-400 p-8 rounded-xl text-center max-w-md">
          <p className="text-xl font-bold mb-2">⚠ Backend Connection Failed</p>
          <p className="text-sm font-mono">{error}</p>
          <p className="text-slate-400 text-sm mt-4">
            Make sure FastAPI is running on <span className="text-white font-mono">http://127.0.0.1:8000</span>
          </p>
        </div>
      </div>
    )
  }

  // --- Dashboard ---
  return (
    <div className="min-h-screen bg-slate-900 p-8 text-white font-sans">

      {/* Header */}
      <header className="mb-10 border-b border-slate-800 pb-6 flex flex-col md:flex-row md:justify-between md:items-center">
        <div>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
            Retail Intelligence Pro
          </h1>
          <p className="text-slate-400 text-sm mt-2">Dynamic Pipeline Execution Engine</p>
        </div>
        <div className="mt-4 md:mt-0">
          <label className={`cursor-pointer px-5 py-3 rounded-lg font-bold transition-all duration-300 border ${uploading ? 'bg-slate-700 text-slate-400 border-slate-600' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]'} flex items-center justify-center`}>
            {uploading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Processing...
              </span>
            ) : 'Upload Data File'}
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              onChange={handleFileUpload} 
              disabled={uploading} 
            />
          </label>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl shadow-lg hover:border-cyan-400 transition-all duration-300">
          <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Total Global Revenue</p>
          <p className="text-4xl font-bold text-cyan-400">
            ${data?.metrics?.totalRevenue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl shadow-lg hover:border-purple-400 transition-all duration-300">
          <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Total Verified Orders</p>
          <p className="text-4xl font-bold text-purple-400">
            {data?.metrics?.totalCustomers?.toLocaleString()}
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl shadow-lg hover:border-emerald-400 transition-all duration-300">
          <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Avg Order Value</p>
          <p className="text-4xl font-bold text-emerald-400">
            ${data?.metrics?.avgOrderValue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

      </div>

      {/* Revenue Bar Chart */}
      <div className="bg-slate-800/30 border border-slate-700 p-6 rounded-2xl mb-10">
        <h2 className="text-2xl font-bold text-white mb-1">Revenue by Country</h2>
        <p className="text-slate-400 text-sm mb-6">Top 10 markets · Gold Layer aggregation</p>

        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={data?.chartData}
            margin={{ top: 10, right: 20, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

            <XAxis
              dataKey="Country"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              angle={-35}
              textAnchor="end"
              interval={0}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
            />

            <YAxis
              tickFormatter={(v) =>
                '$' + (v >= 1_000_000
                  ? (v / 1_000_000).toFixed(1) + 'M'
                  : (v / 1_000).toFixed(0) + 'K')
              }
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              width={70}
            />

            <Tooltip
              cursor={{ fill: 'rgba(34,211,238,0.06)' }}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '12px',
                color: '#f1f5f9',
              }}
              formatter={(value) => [
                '$' + value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
                'Revenue',
              ]}
              labelStyle={{ color: '#22d3ee', fontWeight: 'bold', marginBottom: 4 }}
            />

            <Bar
              dataKey="Revenue"
              fill="#22d3ee"
              radius={[6, 6, 0, 0]}
              maxBarSize={60}
              isAnimationActive={true}
              animationDuration={900}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Market Velocity Table */}
      <div className="bg-slate-800/30 border border-slate-700 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-700 pb-4">
          Aggregate Market Velocity — Top 10 Countries
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data?.chartData?.map((market, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 hover:border-cyan-700 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <span className="text-cyan-500 font-bold text-xl w-8">#{index + 1}</span>
                <span className="text-lg text-slate-200">{market.Country}</span>
              </div>
              <span className="text-emerald-400 font-mono text-lg">
                ${market.Revenue.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default App
