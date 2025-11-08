import React from 'react'
import { Settings, PhoneCall, FileText, Mic2, Info } from 'lucide-react'
import { Link } from 'react-router-dom'

const AgentManage = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Agent Manage</h1>
        <p className="text-slate-400">Quick links to manage your AI receptionist</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl border border-slate-800 bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2"><FileText className="w-5 h-5 text-indigo-400"/> Prompt Settings</h2>
          <p className="text-slate-400 text-sm mb-4">Configure prompts and default responses</p>
          <Link to="/dashboard/owner/agent/prompt" className="btn-primary text-sm">Open</Link>
        </div>

        <div className="p-5 rounded-xl border border-slate-800 bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2"><Mic2 className="w-5 h-5 text-emerald-400"/> Voice Settings</h2>
          <p className="text-slate-400 text-sm mb-4">Manage TTS voice and audio options</p>
          <Link to="/dashboard/owner/agent/voice" className="btn-secondary text-sm">Open</Link>
        </div>

        <div className="p-5 rounded-xl border border-slate-800 bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2"><PhoneCall className="w-5 h-5 text-cyan-400"/> Call History</h2>
          <p className="text-slate-400 text-sm mb-4">Browse recent calls and details</p>
          <Link to="/dashboard/owner/agent/calls" className="btn-secondary text-sm">Open</Link>
        </div>

        <div className="p-5 rounded-xl border border-slate-800 bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2"><Info className="w-5 h-5 text-amber-400"/> Agent Info</h2>
          <p className="text-slate-400 text-sm mb-4">View configuration and system info</p>
          <Link to="/dashboard/owner/agent/info" className="btn-secondary text-sm">Open</Link>
        </div>
      </div>
    </div>
  )
}

export default AgentManage


