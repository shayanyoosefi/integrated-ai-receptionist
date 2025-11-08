import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Mic, MessageSquare, Save, RotateCcw, Volume2, Zap, Plus, X, Mail, Phone, User } from 'lucide-react'

const AgentSettings = () => {
  const [settings, setSettings] = useState({
    agentName: 'Clover AI Assistant',
    greeting: 'Hello! Welcome to The Green Kitchen. How may I help you today?',
    voiceType: 'female-friendly',
    voiceSpeed: 1.0,
    language: 'en-US',
    responseStyle: 'professional',
    enabledFeatures: {
      orderTaking: true,
      reservations: true,
      menuInfo: true,
      hoursInfo: true,
      deliveryTracking: true
    },
    customPrompt: 'You are a helpful AI receptionist for The Green Kitchen, a healthy food restaurant. Be friendly, professional, and efficient. Always ask if the customer has any dietary restrictions or allergies.',
    maxResponseTime: 3,
    fallbackToHuman: true
  })

  const [hasChanges, setHasChanges] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAgentData, setNewAgentData] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value })
    setHasChanges(true)
  }

  const handleFeatureToggle = (feature) => {
    setSettings({
      ...settings,
      enabledFeatures: {
        ...settings.enabledFeatures,
        [feature]: !settings.enabledFeatures[feature]
      }
    })
    setHasChanges(true)
  }

  const handleSave = () => {
    // Save settings logic
    setHasChanges(false)
    alert('Settings saved successfully!')
  }

  const handleReset = () => {
    // Reset to defaults
    setHasChanges(false)
  }

  const handleCreateAgent = () => {
    setShowCreateModal(true)
  }

  const handleConfirmCreate = () => {
    // Basic validation
    if (!newAgentData.name.trim()) {
      alert('Please enter an agent name');
      return;
    }
    
    if (!newAgentData.email.trim()) {
      alert('Please enter an email address');
      return;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newAgentData.email)) {
      alert('Please enter a valid email address');
      return;
    }
    
    // Phone validation (basic)
    if (newAgentData.phone && newAgentData.phone.trim()) {
      // Remove all non-digits
      const cleanPhone = newAgentData.phone.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        alert('Please enter a valid phone number (at least 10 digits)');
        return;
      }
    }
    
    // Reset form with new agent defaults
    setSettings({
      agentName: newAgentData.name,
      greeting: `Hello! I'm ${newAgentData.name}, your AI assistant. How can I help you today?`,
      voiceType: 'female-friendly',
      voiceSpeed: 1.0,
      language: 'en-US',
      responseStyle: 'professional',
      enabledFeatures: {
        orderTaking: true,
        reservations: true,
        menuInfo: true,
        hoursInfo: true,
        deliveryTracking: true
      },
      customPrompt: `You are ${newAgentData.name}, an AI assistant. Contact: ${newAgentData.email}${newAgentData.phone ? ` | Phone: ${newAgentData.phone}` : ''}`,
      maxResponseTime: 3,
      fallbackToHuman: true
    });
    setHasChanges(false);
    setShowCreateModal(false);
    setNewAgentData({ name: '', email: '', phone: '' });
  }

  const handleCancelCreate = () => {
    setShowCreateModal(false);
    setNewAgentData({ name: '', email: '', phone: '' });
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Create Agent Modal - Fully Dark Theme */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-gray-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-700"
          >
            {/* Header */}
            <div className="bg-clover-800 p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Create New Agent</h3>
                <button 
                  onClick={handleCancelCreate}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-clover-100 mt-2">Enter the details for your new AI agent</p>
            </div>
            
            {/* Body */}
            <div className="p-6">
              <div className="space-y-5">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Agent Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={newAgentData.name}
                      onChange={(e) => setNewAgentData({...newAgentData, name: e.target.value})}
                      className="pl-10 w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-clover-500 focus:border-clover-500 transition-all"
                      placeholder="e.g., Support Bot, Sales Assistant"
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={newAgentData.email}
                      onChange={(e) => setNewAgentData({...newAgentData, email: e.target.value})}
                      className="pl-10 w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-clover-500 focus:border-clover-500 transition-all"
                      placeholder="e.g., agent@example.com"
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Phone Number (Optional)
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      value={newAgentData.phone}
                      onChange={(e) => setNewAgentData({...newAgentData, phone: e.target.value})}
                      className="pl-10 w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-clover-500 focus:border-clover-500 transition-all"
                      placeholder="e.g., (555) 123-4567"
                    />
                  </div>
                </div>
              </div>
              
              {/* Buttons */}
              <div className="flex space-x-3 mt-8">
                <button
                  onClick={handleCancelCreate}
                  className="flex-1 py-3 px-4 border border-gray-700 rounded-lg text-gray-200 font-medium bg-gray-800 hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmCreate}
                  className="flex-1 py-3 px-4 bg-clover-600 rounded-lg text-white font-medium hover:bg-clover-700 transition-all flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Agent</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Agent Settings</h1>
          <p className="text-gray-600">Configure your AI receptionist's behavior and preferences</p>
        </div>
        <button 
          onClick={handleCreateAgent} 
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Agent</span>
        </button>
      </div>

      {/* Save Banner */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-clover-50 border-clover-200 mb-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-clover-800 font-medium">You have unsaved changes</p>
            <div className="flex space-x-2">
              <button onClick={handleReset} className="btn-secondary text-sm">
                Discard
              </button>
              <button onClick={handleSave} className="btn-primary text-sm flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Quick Agent Pages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <a href="/dashboard/owner/agent/manage" className="card hover:bg-slate-900">
          <div className="text-slate-100 font-semibold">Manage</div>
          <p className="text-slate-400 text-sm">Shortcuts to prompts, voice, calls, info</p>
        </a>
        <a href="/dashboard/owner/agent/analytics" className="card hover:bg-slate-900">
          <div className="text-slate-100 font-semibold">Analytics</div>
          <p className="text-slate-400 text-sm">Overview and performance insights</p>
        </a>
      </div>

      {/* Basic Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Bot className="w-6 h-6 text-clover-600" />
          <h2 className="text-xl font-semibold text-gray-900">Basic Configuration</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Agent Name
            </label>
            <input
              type="text"
              value={settings.agentName}
              onChange={(e) => handleChange('agentName', e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Greeting Message
            </label>
            <textarea
              value={settings.greeting}
              onChange={(e) => handleChange('greeting', e.target.value)}
              className="input-field resize-none"
              rows="3"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Language
              </label>
              <select
                value={settings.language}
                onChange={(e) => handleChange('language', e.target.value)}
                className="input-field"
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Spanish</option>
                <option value="fr-FR">French</option>
                <option value="de-DE">German</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Response Style
              </label>
              <select
                value={settings.responseStyle}
                onChange={(e) => handleChange('responseStyle', e.target.value)}
                className="input-field"
              >
                <option value="professional">Professional</option>
                <option value="friendly">Friendly</option>
                <option value="casual">Casual</option>
                <option value="formal">Formal</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Voice Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card mb-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Mic className="w-6 h-6 text-clover-600" />
          <h2 className="text-xl font-semibold text-gray-900">Voice Configuration</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Voice Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'male-professional', label: '🎙️ Male Professional' },
                { value: 'female-friendly', label: '🎙️ Female Friendly' },
                { value: 'male-casual', label: '🎙️ Male Casual' },
                { value: 'female-professional', label: '🎙️ Female Professional' }
              ].map(voice => (
                <button
                  key={voice.value}
                  onClick={() => handleChange('voiceType', voice.value)}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                    settings.voiceType === voice.value
                      ? 'border-clover-600 bg-clover-50 text-clover-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {voice.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Voice Speed
              </label>
              <span className="text-sm font-semibold text-clover-600">{settings.voiceSpeed}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={settings.voiceSpeed}
              onChange={(e) => handleChange('voiceSpeed', parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Slow (0.5x)</span>
              <span>Normal (1.0x)</span>
              <span>Fast (2.0x)</span>
            </div>
          </div>

          <button className="btn-secondary flex items-center space-x-2 w-full justify-center">
            <Volume2 className="w-4 h-4" />
            <span>Test Voice</span>
          </button>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card mb-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Zap className="w-6 h-6 text-clover-600" />
          <h2 className="text-xl font-semibold text-gray-900">Enabled Features</h2>
        </div>

        <div className="space-y-3">
          {Object.entries(settings.enabledFeatures).map(([feature, enabled]) => (
            <div key={feature} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg ${enabled ? 'bg-clover-100' : 'bg-gray-200'} flex items-center justify-center`}>
                  <MessageSquare className={`w-5 h-5 ${enabled ? 'text-clover-600' : 'text-gray-400'}`} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 capitalize">
                    {feature.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <p className="text-xs text-gray-500">
                    {enabled ? 'Currently enabled' : 'Currently disabled'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleFeatureToggle(feature)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enabled ? 'bg-clover-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Advanced Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card mb-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <MessageSquare className="w-6 h-6 text-clover-600" />
          <h2 className="text-xl font-semibold text-gray-900">Advanced Configuration</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom System Prompt
            </label>
            <textarea
              value={settings.customPrompt}
              onChange={(e) => handleChange('customPrompt', e.target.value)}
              className="input-field resize-none font-mono text-sm"
              rows="6"
              placeholder="Enter custom instructions for the AI agent..."
            />
            <p className="mt-2 text-xs text-gray-500">
              This prompt guides the AI's behavior and responses. Be specific and clear.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Response Time (seconds)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={settings.maxResponseTime}
              onChange={(e) => handleChange('maxResponseTime', parseInt(e.target.value))}
              className="input-field"
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="fallbackToHuman"
              checked={settings.fallbackToHuman}
              onChange={(e) => handleChange('fallbackToHuman', e.target.checked)}
              className="w-4 h-4 text-clover-600 rounded focus:ring-clover-500"
            />
            <label htmlFor="fallbackToHuman" className="text-sm text-gray-700">
              Enable fallback to human agent when AI can't handle request
            </label>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3">
        <button onClick={handleReset} className="btn-secondary flex items-center space-x-2">
          <RotateCcw className="w-4 h-4" />
          <span>Reset to Defaults</span>
        </button>
        <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
          <Save className="w-4 h-4" />
          <span>Save All Changes</span>
        </button>
      </div>
    </div>
  )
}

export default AgentSettings