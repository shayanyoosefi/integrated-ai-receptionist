import React from 'react'
import { Bot, Settings2, Globe, Database, Phone, Mic } from 'lucide-react'

const AgentInfo = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Agent Info</h1>
        <p className="text-slate-400">Configuration overview</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center gap-2 mb-2"><Bot className="w-5 h-5 text-blue-400"/><h2 className="text-slate-100 font-semibold">Voice</h2></div>
          <div className="text-slate-400 text-sm">ID, model, temperature, speed, volume...</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center gap-2 mb-2"><Settings2 className="w-5 h-5 text-green-400"/><h2 className="text-slate-100 font-semibold">Response Engine</h2></div>
          <div className="text-slate-400 text-sm">Type, LLM ID, version...</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center gap-2 mb-2"><Mic className="w-5 h-5 text-purple-400"/><h2 className="text-slate-100 font-semibold">Conversation</h2></div>
          <div className="text-slate-400 text-sm">Responsiveness, interruptions, reminders...</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center gap-2 mb-2"><Globe className="w-5 h-5 text-orange-400"/><h2 className="text-slate-100 font-semibold">Language & Speech</h2></div>
          <div className="text-slate-400 text-sm">Language, STT mode, boosted keywords...</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center gap-2 mb-2"><Phone className="w-5 h-5 text-cyan-400"/><h2 className="text-slate-100 font-semibold">Calls</h2></div>
          <div className="text-slate-400 text-sm">Max duration, silence end, ring time...</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center gap-2 mb-2"><Database className="w-5 h-5 text-pink-400"/><h2 className="text-slate-100 font-semibold">Data & Privacy</h2></div>
          <div className="text-slate-400 text-sm">Storage, channels, privacy flags...</div>
        </div>
      </div>
    </div>
  )
}

export default AgentInfo


