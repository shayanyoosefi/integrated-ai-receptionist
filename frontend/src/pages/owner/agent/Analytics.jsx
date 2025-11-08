import React from 'react'
import { BarChart3, PieChart } from 'lucide-react'

const AgentAnalytics = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Agent Analytics</h1>
        <p className="text-slate-400">Overview and performance insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between"><span className="text-slate-400 text-sm">Calls handled</span><BarChart3 className="w-4 h-4 text-indigo-400"/></div>
          <div className="text-2xl font-bold text-slate-100 mt-2">0</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between"><span className="text-slate-400 text-sm">Resolved</span><PieChart className="w-4 h-4 text-green-400"/></div>
          <div className="text-2xl font-bold text-slate-100 mt-2">0</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between"><span className="text-slate-400 text-sm">Unresolved</span><PieChart className="w-4 h-4 text-rose-400"/></div>
          <div className="text-2xl font-bold text-slate-100 mt-2">0</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between"><span className="text-slate-400 text-sm">Transfers</span><BarChart3 className="w-4 h-4 text-purple-400"/></div>
          <div className="text-2xl font-bold text-slate-100 mt-2">0</div>
        </div>
      </div>
    </div>
  )
}

export default AgentAnalytics


