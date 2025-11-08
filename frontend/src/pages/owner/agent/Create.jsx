import React, { useState } from 'react'
import { Sparkles } from 'lucide-react'

const AgentCreate = () => {
  const [form, setForm] = useState({ email:'', name:'', password:'', confirmPassword:'', hasPhoneNumber:false })
  const [submitting, setSubmitting] = useState(false)

  const onChange = (k, v) => setForm(prev => ({ ...prev, [k]: v }))
  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      // TODO: connect to Donya backend API
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Create Agent</h1>
        <p className="text-slate-400">Create a new AI receptionist agent</p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Agent Email</label>
            <input type="email" className="input-field" value={form.email} onChange={e=>onChange('email', e.target.value)} placeholder="agent@example.com"/>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Agent Name</label>
            <input className="input-field" value={form.name} onChange={e=>onChange('name', e.target.value)} placeholder="Full name"/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-slate-300 mb-2">Password</label>
              <input type="password" className="input-field" value={form.password} onChange={e=>onChange('password', e.target.value)} placeholder="Create a password"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Confirm Password</label>
              <input type="password" className="input-field" value={form.confirmPassword} onChange={e=>onChange('confirmPassword', e.target.value)} placeholder="Confirm password"/>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input id="hasPhone" type="checkbox" checked={form.hasPhoneNumber} onChange={e=>onChange('hasPhoneNumber', e.target.checked)} className="w-4 h-4"/>
            <label htmlFor="hasPhone" className="text-sm text-slate-300">Has phone number</label>
          </div>

          <div className="pt-2">
            <button type="submit" disabled={submitting} className="btn-primary inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4"/>
              {submitting? 'Creating...' : 'Create Agent'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AgentCreate


