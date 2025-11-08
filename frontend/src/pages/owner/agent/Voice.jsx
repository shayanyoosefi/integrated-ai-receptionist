import React, { useState } from 'react'
import { Save, Volume2 } from 'lucide-react'

const AgentVoice = () => {
  const [provider, setProvider] = useState('')
  const [accent, setAccent] = useState('')
  const [gender, setGender] = useState('')
  const [age, setAge] = useState('')
  const [updating, setUpdating] = useState(false)

  const handleUpdate = async () => {
    setUpdating(true)
    try {
      // TODO: connect to Donya backend API
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Voice Settings</h1>
        <p className="text-slate-400">Choose and update your agent voice</p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Volume2 className="w-5 h-5 text-emerald-400"/>
          <h2 className="text-slate-100 font-semibold">Filters</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select value={provider} onChange={e=>setProvider(e.target.value)} className="input-field"><option value="">All Providers</option></select>
          <select value={accent} onChange={e=>setAccent(e.target.value)} className="input-field"><option value="">All Accents</option></select>
          <select value={gender} onChange={e=>setGender(e.target.value)} className="input-field"><option value="">All Genders</option></select>
          <select value={age} onChange={e=>setAge(e.target.value)} className="input-field"><option value="">All Ages</option></select>
        </div>

        <div className="mt-6 flex justify-end">
          <button onClick={handleUpdate} disabled={updating} className="btn-secondary flex items-center gap-2">
            <Save className="w-4 h-4"/>
            {updating? 'Updating...' : 'Update Agent Voice'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AgentVoice


