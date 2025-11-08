import React from 'react'
import { Menu, Bell, Search, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Header = ({ sidebarOpen, setSidebarOpen, userRole, theme, setTheme }) => {
  const roleLabels = {
    customer: 'Customer Dashboard',
    owner: 'Restaurant Owner Dashboard',
    admin: 'Admin Dashboard',
  }

  const navigate = useNavigate()
  const { logout } = useAuth()

  return (
    <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        {/* Home Link */}
        <Link
          to="/"
          className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
          title="Go to Landing Page"
        >
          <Home className="w-5 h-5 text-slate-300" />
        </Link>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Menu className="w-5 h-5 text-slate-300" />
        </button>

        <div className="hidden md:block">
          <h1 className="text-lg font-semibold text-slate-100">{roleLabels[userRole]}</h1>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search Bar */}
        <div className="hidden md:flex search-input w-64">
          <Search className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Bell className="w-5 h-5 text-slate-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-clover-600 rounded-full"></span>
        </motion.button>

        {/* Logout */}
        <button
          onClick={() => { logout(); navigate('/login', { replace: true }) }}
          className="btn-secondary px-3 py-2 text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Header

