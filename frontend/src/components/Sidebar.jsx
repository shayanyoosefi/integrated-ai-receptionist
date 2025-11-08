import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ShoppingBag,
  BarChart3,
  User,
  Menu as MenuIcon,
  Compass,
  Heart,
  MessageCircle,
  Package,
  TrendingUp,
  Gift,
  Settings,
  Users,
  Store,
  MessageSquare,
  X
} from 'lucide-react'

const navigationConfig = {
  customer: [
    { name: 'Orders', path: '/dashboard/customer/orders', icon: ShoppingBag },
    { name: 'Analytics', path: '/dashboard/customer/analytics', icon: BarChart3 },
    { name: 'Personal Info', path: '/dashboard/customer/profile', icon: User },
    { name: 'Explore', path: '/dashboard/customer/explore', icon: Compass },
    { name: 'Favorite Restaurants', path: '/dashboard/customer/favorites', icon: Heart },
    { name: 'Contact Agent', path: '/dashboard/customer/contact', icon: MessageCircle },
  ],
  owner: [
    { name: 'Restaurant Menu', path: '/dashboard/owner/menu', icon: MenuIcon },
    { name: 'Inventory', path: '/dashboard/owner/inventory', icon: Package },
    { name: 'Analytics', path: '/dashboard/owner/analytics', icon: TrendingUp },
    { name: 'Combos', path: '/dashboard/owner/combos', icon: Gift },
    { name: 'Agent Settings', path: '/dashboard/owner/agent-settings', icon: Settings },
    { name: 'Customers', path: '/dashboard/owner/customers', icon: Users },
  ],
  admin: [
    { name: 'Restaurants', path: '/dashboard/admin/restaurants', icon: Store },
    { name: 'Customers', path: '/dashboard/admin/customers', icon: Users },
    { name: 'Feedbacks', path: '/dashboard/admin/feedbacks', icon: MessageSquare },
  ],
}

const Sidebar = ({ userRole, setUserRole, isOpen, onClose }) => {
  const location = useLocation()
  const navigation = navigationConfig[userRole] || []

  const roleLabels = {
    customer: 'Customer',
    owner: 'Restaurant Owner',
    admin: 'Administrator',
  }

  return (
    <>
      {/* Mobile Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        exit={{ x: -280 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed lg:relative inset-y-0 left-0 z-30 w-72 bg-slate-950 border-r border-slate-800 flex flex-col"
      >
        {/* Logo & Close Button */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-clover-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-xl font-bold text-slate-100">Clover AI</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Role Selector removed for production auth */}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="px-3 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/')
              const Icon = item.icon

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200
                    ${isActive
                      ? 'bg-slate-900 text-clover-400 font-medium'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-clover-500' : 'text-slate-500'}`} />
                  <span className="text-sm">{item.name}</span>
                </Link>
              )
            })}
          </div>
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-slate-900">
            <div className="w-10 h-10 rounded-full bg-clover-600 flex items-center justify-center">
              <span className="text-white font-medium text-sm">JD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-100 truncate">John Doe</p>
              <p className="text-xs text-slate-400 truncate">{roleLabels[userRole]}</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

export default Sidebar

