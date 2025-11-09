import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bot, Mic, MessageSquare, Save, RotateCcw, Volume2, Zap, Plus, X, Mail, Phone, User } from 'lucide-react'

const AgentSettings = () => {
  const [settings, setSettings] = useState(null)
  const [hasChanges, setHasChanges] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAgentData, setNewAgentData] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(true)

  // Load settings from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/agent/settings")
      .then(res => res.json())
      .then(data => {
        if (data.settings) setSettings(data.settings)
      })
      .catch(err => console.error("Error loading settings:", err))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }))
    setHasChanges(true)
  }

  const handleFeatureToggle = (feature) => {
    setSettings(prev => ({
      ...prev,
      enabledFeatures: {
        ...prev.enabledFeatures,
        [feature]: !prev.enabledFeatures[feature]
      }
    }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/agent/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings)
      })
      const data = await res.json()
      if (data.success) {
        alert("✅ Settings saved successfully!")
        setHasChanges(false)
      } else {
        alert("❌ Failed to save settings")
      }
    } catch (err) {
      console.error(err)
      alert("❌ Error saving settings")
    }
  }

  const handleReset = async () => {
    if (window.confirm("Reset all settings to defaults?")) {
      const res = await fetch("http://localhost:5000/api/agent/settings")
      const data = await res.json()
      if (data.settings) {
        setSettings(data.settings)
        setHasChanges(false)
      }
    }
  }

  const handleCreateAgent = () => setShowCreateModal(true)

  const handleConfirmCreate = async () => {
    if (!newAgentData.name.trim() || !newAgentData.email.trim()) {
      alert("Please enter name and email")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/agent/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAgentData)
      })
      const data = await res.json()
      if (data.success) {
        alert("✅ Agent created successfully!")
        setSettings(data.settings)
        setShowCreateModal(false)
        setNewAgentData({ name: '', email: '', phone: '' })
        setHasChanges(false)
      } else {
        alert("❌ " + (data.error || "Failed to create agent"))
      }
    } catch (err) {
      console.error(err)
      alert("❌ Error creating agent")
    }
  }

  const handleCancelCreate = () => {
    setShowCreateModal(false)
    setNewAgentData({ name: '', email: '', phone: '' })
  }

  if (loading) return <div className="text-center p-10 text-gray-600">Loading settings...</div>
  if (!settings) return <div className="text-center p-10 text-red-500">Failed to load settings</div>

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Modal for creating new agent */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl shadow-2xl w-full max-w-md border border-gray-700 p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Create New Agent</h3>
              <button onClick={handleCancelCreate} className="text-white hover:text-gray-300">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Agent Name</label>
                <input
                  value={newAgentData.name}
                  onChange={(e) => setNewAgentData({ ...newAgentData, name: e.target.value })}
                  className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700"
                  placeholder="Clover AI"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Email</label>
                <input
                  value={newAgentData.email}
                  onChange={(e) => setNewAgentData({ ...newAgentData, email: e.target.value })}
                  className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700"
                  placeholder="agent@domain.com"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Phone (optional)</label>
                <input
                  value={newAgentData.phone}
                  onChange={(e) => setNewAgentData({ ...newAgentData, phone: e.target.value })}
                  className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="flex space-x-2 mt-6">
                <button onClick={handleCancelCreate} className="flex-1 py-2 bg-gray-800 text-gray-300 rounded-lg border border-gray-700 hover:bg-gray-700">
                  Cancel
                </button>
                <button onClick={handleConfirmCreate} className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Create Agent
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">AI Agent Settings</h1>
          <p className="text-gray-600">Manage your agent’s behavior, voice, and features</p>
        </div>
        <button onClick={handleCreateAgent} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Agent</span>
        </button>
      </div>

      {/* Unsaved banner */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-yellow-50 border border-yellow-300 rounded-lg mb-6 flex justify-between items-center"
        >
          <p className="text-yellow-800 font-medium">You have unsaved changes</p>
          <div className="flex space-x-2">
            <button onClick={handleReset} className="bg-gray-100 px-3 py-1 rounded-md border">Discard</button>
            <button onClick={handleSave} className="bg-green-600 text-white px-3 py-1 rounded-md flex items-center space-x-1">
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Basic Configuration */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Bot className="w-6 h-6 text-green-600" />
          <h2 className="text-lg font-semibold">Basic Configuration</h2>
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-2">Agent Name</label>
        <input
          type="text"
          value={settings.agentName}
          onChange={(e) => handleChange('agentName', e.target.value)}
          className="w-full mb-4 px-3 py-2 border rounded-md"
        />

        <label className="block text-sm font-medium text-gray-700 mb-2">Greeting Message</label>
        <textarea
          value={settings.greeting}
          onChange={(e) => handleChange('greeting', e.target.value)}
          rows="3"
          className="w-full px-3 py-2 border rounded-md"
        />
      </motion.div>

      {/* Voice Configuration */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Mic className="w-6 h-6 text-green-600" />
          <h2 className="text-lg font-semibold">Voice Configuration</h2>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { value: 'male-professional', label: '🎙️ Male Professional' },
            { value: 'female-friendly', label: '🎙️ Female Friendly' },
            { value: 'male-casual', label: '🎙️ Male Casual' },
            { value: 'female-professional', label: '🎙️ Female Professional' }
          ].map(v => (
            <button
              key={v.value}
              onClick={() => handleChange('voiceType', v.value)}
              className={`p-3 rounded-md border ${settings.voiceType === v.value ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200'}`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-1">Voice Speed ({settings.voiceSpeed}x)</label>
        <input
          type="range"
          min="0.5"
          max="2.0"
          step="0.1"
          value={settings.voiceSpeed}
          onChange={(e) => handleChange('voiceSpeed', parseFloat(e.target.value))}
          className="w-full"
        />
      </motion.div>

      {/* Save buttons */}
      <div className="flex justify-end space-x-3">
        <button onClick={handleReset} className="border px-4 py-2 rounded-md flex items-center space-x-2">
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
        <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center space-x-2">
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  )
}

export default AgentSettings
