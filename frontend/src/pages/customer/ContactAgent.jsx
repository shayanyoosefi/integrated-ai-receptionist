import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Mic, Send, Phone, Mail, Clock, Bot, User } from 'lucide-react'
import { supabase, testSupabaseConnection, getRealStateData, saveChatMessage, getChatHistory } from '../../lib/supabase'

const ContactAgent = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I am your AI agent. How can I help you today?',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [chatId, setChatId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [supabaseConnected, setSupabaseConnected] = useState(false)
  const [realStateData, setRealStateData] = useState(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
    }
  }, [messages])

  // Initialize Supabase connection and load real_state data
  useEffect(() => {
    const initSupabase = async () => {
      try {
        // Test Supabase connection
        const connectionResult = await testSupabaseConnection()
        if (connectionResult.success) {
          setSupabaseConnected(true)
          console.log('Supabase connected successfully')
        } else {
          console.error('Supabase connection failed:', connectionResult.error)
        }

        // Load real_state data for chatbot context
        const realStateResult = await getRealStateData()
        if (realStateResult.success) {
          setRealStateData(realStateResult.data)
          console.log('Real state data loaded:', realStateResult.data)
        } else {
          console.error('Failed to load real state data:', realStateResult.error)
        }
      } catch (error) {
        console.error('Error initializing Supabase:', error)
      }
    }

    initSupabase()
  }, [])

  useEffect(() => {
    const initChat = async () => {
      try {
        // Create a mock chat ID for local testing
        const mockChatId = 'chat_' + Date.now()
        setChatId(mockChatId)
        console.log('Mock chat created:', mockChatId)
        
        // Load chat history from Supabase if connected
        if (supabaseConnected) {
          try {
            const historyResult = await getChatHistory(mockChatId)
            if (historyResult.success && historyResult.data.length > 0) {
              const historyMessages = historyResult.data.map((msg, index) => ({
                id: index + 1,
                type: msg.type,
                content: msg.message,
                timestamp: new Date(msg.created_at).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
              }))
              setMessages(prev => [...prev, ...historyMessages])
            }
          } catch (error) {
            console.error('Error loading chat history:', error)
          }
        }
      } catch (e) {
        console.error('create chat error', e)
      }
    }
    initChat()
  }, [supabaseConnected])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !chatId) return
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setLoading(true)

    // Save user message to Supabase if connected
    if (supabaseConnected) {
      try {
        await saveChatMessage(chatId, userMessage.content, 'user')
      } catch (error) {
        console.error('Error saving user message to Supabase:', error)
      }
    }

    // Simulate AI response based on user input and real_state data
    setTimeout(async () => {
      let replyText = ''
      
      // Simple AI responses based on keywords
      const userInput = userMessage.content.toLowerCase()
      
      if (userInput.includes('property') || userInput.includes('apartment') || userInput.includes('house')) {
        if (realStateData && realStateData.length > 0) {
          const randomProperty = realStateData[Math.floor(Math.random() * realStateData.length)]
          replyText = `🏠 I found a great property for you!\n\n📍 Location: ${randomProperty.city}, ${randomProperty.neighborhood}\n🏠 Type: ${randomProperty.type}\n💰 Rent: $${randomProperty.monthly_rent}/month\n📏 Size: ${randomProperty.size_m2}m²\n🛏️ Rooms: ${randomProperty.rooms}\n🚿 Bathrooms: ${randomProperty.bathrooms}\n\nWould you like more details about this property?`
        } else {
          replyText = '🏠 I can help you find properties! I have access to our property database. What type of property are you looking for?'
        }
      } else if (userInput.includes('price') || userInput.includes('rent') || userInput.includes('cost')) {
        replyText = '💰 Our rental prices range from $1,300 to $3,200 per month depending on location and property type. Would you like me to show you specific properties in your budget?'
      } else if (userInput.includes('location') || userInput.includes('area') || userInput.includes('city')) {
        replyText = '📍 We have properties in multiple cities including New York, Los Angeles, Chicago, Seattle, San Francisco, Austin, Denver, Portland, and San Jose. Which city interests you?'
      } else if (userInput.includes('help') || userInput.includes('support')) {
        replyText = '🤝 I\'m here to help! I can assist you with:\n• Finding properties\n• Rental information\n• Location searches\n• Property details\n• General questions\n\nWhat would you like to know?'
      } else {
        replyText = '🤖 Thanks for your message! I\'m here to help you with property searches, rental information, and any questions you might have. How can I assist you today?'
      }

      const botMessage = {
        id: userMessage.id + 1,
        type: 'bot',
        content: replyText,
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botMessage])

      // Save bot message to Supabase if connected
      if (supabaseConnected) {
        try {
          await saveChatMessage(chatId, botMessage.content, 'bot')
        } catch (error) {
          console.error('Error saving bot message to Supabase:', error)
        }
      }
      
      setLoading(false)
    }, 1500) // Simulate response delay
  }

  const quickActions = [
    { label: 'Find Properties', icon: '🏠', message: 'I want to find properties' },
    { label: 'Rent Info', icon: '💰', message: 'Tell me about rental prices' },
    { label: 'Location Search', icon: '📍', message: 'Show me properties in specific areas' },
    { label: 'Property Details', icon: '📋', message: 'I need property information' },
    { label: 'Contact Support', icon: '📞', message: 'I need help with my account' },
    { label: 'Other Questions', icon: '💬', message: 'I have other questions' }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact AI Agent</h1>
        <p className="text-gray-600">Get instant help with your orders and questions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-0 h-[600px] flex flex-col"
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-clover-600 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">AI Receptionist</h3>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-600">Online</span>
                    {supabaseConnected && (
                      <div className="flex items-center space-x-1 ml-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-xs text-blue-600">Supabase Connected</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Phone className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Mail className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[70%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' ? 'bg-clover-600' : 'bg-gray-200'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-5 h-5 text-white" />
                      ) : (
                        <Bot className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                    <div>
                      <div className={`rounded-2xl px-4 py-2 ${
                        message.type === 'user'
                          ? 'bg-clover-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 px-2">{message.timestamp}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsRecording(!isRecording)}
                  className={`p-3 rounded-lg transition-all ${
                    isRecording
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 input-field"
                />
                <button
                  onClick={handleSendMessage}
                  className="btn-primary p-3 disabled:opacity-60"
                  disabled={!chatId || loading}
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              {!chatId && (
                <p className="text-xs text-gray-500 mt-2">Connecting to agent...</p>
              )}
              {chatId && (
                <p className="text-xs text-green-600 mt-2">Connected to agent</p>
              )}
              {loading && (
                <p className="text-xs text-gray-500 mt-2">Receiving response...</p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-3 bg-gray-50 hover:bg-clover-50 rounded-lg transition-all text-center"
                  onClick={() => setInputMessage(action.message)}
                >
                  <div className="text-2xl mb-1">{action.icon}</div>
                  <p className="text-xs font-medium text-gray-900">{action.label}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Support Hours */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-clover-600" />
              Support Hours
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Monday - Friday</span>
                <span className="font-medium text-gray-900">24/7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Saturday</span>
                <span className="font-medium text-gray-900">24/7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sunday</span>
                <span className="font-medium text-gray-900">24/7</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-clover-50 rounded-lg">
              <p className="text-sm text-clover-800">
                <strong>AI Agent is always available!</strong> Get instant help with properties, rentals, and more.
              </p>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Contact Methods</h3>
            <div className="space-y-3">
              <a href="tel:+15551234567" className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <Phone className="w-5 h-5 text-clover-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Call Us</p>
                  <p className="text-xs text-gray-600">+1 (555) 123-4567</p>
                </div>
              </a>
              <a href="mailto:support@clover.com" className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <Mail className="w-5 h-5 text-clover-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Email Us</p>
                  <p className="text-xs text-gray-600">support@clover.com</p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ContactAgent

