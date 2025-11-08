import React from 'react'
import { Loader2 } from 'lucide-react'

const AgentCalls = () => {
  const loading = false
  const calls = []

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Call History</h1>
        <p className="text-slate-400">Review recent sessions</p>
      </div>

      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
        <div className="p-3 text-sm flex items-center justify-between border-b border-slate-800 text-slate-300">
          <span className="text-slate-100">Call History</span>
          <span>{calls.length} sessions</span>
        </div>
        <div className="grid grid-cols-5 gap-2 px-3 py-2 text-xs font-medium text-left border-b border-slate-800 bg-slate-900 text-slate-400">
          <div>Time</div>
          <div>Type</div>
          <div>Status</div>
          <div>Duration</div>
          <div className="text-right">Actions</div>
        </div>
        <div>
          {loading ? (
            <div className="p-6 flex items-center justify-center text-slate-400"><Loader2 className="w-5 h-5 animate-spin"/></div>
          ) : calls.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">No results</div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default AgentCalls


