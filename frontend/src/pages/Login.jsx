import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { authenticate } from '../mock/users'

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { role, login } = useAuth()

  useEffect(() => {
    if (role) {
      const target = role === 'customer' ? '/dashboard/customer/orders' : role === 'owner' ? '/dashboard/owner/menu' : '/dashboard/admin/restaurants'
      navigate(target, { replace: true })
    }
  }, [role, navigate])

  const resolveUserRole = (emailAddr) => {
    // Demo-only resolver. In production, fetch from backend based on auth token
    const stored = localStorage.getItem('role')
    if (stored) return stored
    if (emailAddr?.includes('admin')) return 'admin'
    if (emailAddr?.includes('owner')) return 'owner'
    return 'customer'
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      // TODO: Replace with real auth call
      await new Promise((r) => setTimeout(r, 400))
      const user = authenticate(email, password)
      if (!user) {
        throw new Error('Invalid credentials')
      }
      login(user.role)
      const resolved = user.role
      const target = resolved === 'customer' ? '/dashboard/customer/orders' : resolved === 'owner' ? '/dashboard/owner/menu' : '/dashboard/admin/restaurants'
      navigate(target)
    } catch (e) {
      setError('Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md card border border-slate-800 bg-slate-950"
      >
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-2 mb-2">
            <div className="w-8 h-8 bg-clover-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">C</span>
            </div>
            <span className="text-xl font-bold">Clover AI</span>
          </div>
          <h1 className="text-2xl font-semibold">Sign in to your account</h1>
          <p className="text-sm text-muted mt-1">Access your dashboard</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-950/30 px-3 py-2 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-2.5"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-muted">
          By continuing you agree to our Terms and Privacy Policy.
        </div>
      </motion.div>
    </div>
  )
}

export default Login


