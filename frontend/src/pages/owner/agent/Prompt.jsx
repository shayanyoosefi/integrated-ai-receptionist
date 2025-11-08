import React, { useState } from 'react'
import { Save, MessageSquare } from 'lucide-react'

const AgentPrompt = () => {
  const [greeting, setGreeting] = useState('')
  const [generalPrompt, setGeneralPrompt] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      // TODO: connect to Donya backend API
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Prompt Settings</h1>
        <p className="text-slate-400">Configure greeting and additional prompt</p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-green-400"/>
          <h2 className="text-slate-100 font-semibold">Response Templates</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Greeting</label>
            <textarea value={greeting} onChange={e=>setGreeting(e.target.value)} className="input-field resize-none" rows={3} placeholder="Enter initial message..."/>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Additional Prompt</label>
            <textarea value={generalPrompt} onChange={e=>setGeneralPrompt(e.target.value)} className="input-field resize-none font-mono text-sm" rows={6} placeholder="Enter additional instructions..."/>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4"/>
            {saving? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AgentPrompt


