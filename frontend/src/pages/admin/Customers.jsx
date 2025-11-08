import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, Mail, Phone, Lock, XCircle, Eye, Shield } from 'lucide-react'

const Customers = () => {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 123-4567',
      totalOrders: 24,
      totalSpent: 1240,
      joinedDate: 'Jan 15, 2024',
      lastActive: '2 hours ago',
      status: 'active',
      accountType: 'regular'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'mchen@email.com',
      phone: '+1 (555) 234-5678',
      totalOrders: 18,
      totalSpent: 890,
      joinedDate: 'Feb 3, 2024',
      lastActive: '1 day ago',
      status: 'active',
      accountType: 'regular'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '+1 (555) 345-6789',
      totalOrders: 31,
      totalSpent: 1680,
      joinedDate: 'Dec 20, 2023',
      lastActive: '5 hours ago',
      status: 'active',
      accountType: 'vip'
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david.k@email.com',
      phone: '+1 (555) 456-7890',
      totalOrders: 8,
      totalSpent: 420,
      joinedDate: 'Mar 10, 2024',
      lastActive: '3 days ago',
      status: 'active',
      accountType: 'regular'
    },
    {
      id: 5,
      name: 'Jessica Taylor',
      email: 'j.taylor@email.com',
      phone: '+1 (555) 567-8901',
      totalOrders: 15,
      totalSpent: 725,
      joinedDate: 'Jan 28, 2024',
      lastActive: '1 week ago',
      status: 'suspended',
      accountType: 'regular'
    },
    {
      id: 6,
      name: 'Robert Wilson',
      email: 'r.wilson@email.com',
      phone: '+1 (555) 678-9012',
      totalOrders: 42,
      totalSpent: 2150,
      joinedDate: 'Nov 5, 2023',
      lastActive: '30 min ago',
      status: 'active',
      accountType: 'vip'
    }
  ])

  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    suspended: customers.filter(c => c.status === 'suspended').length,
    vip: customers.filter(c => c.accountType === 'vip').length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0)
  }

  const getStatusBadge = (status) => {
    const config = {
      active: { label: 'Active', color: 'badge-success' },
      suspended: { label: 'Suspended', color: 'badge-danger' },
      inactive: { label: 'Inactive', color: 'badge-warning' }
    }
    const { label, color } = config[status]
    return <span className={`badge ${color}`}>{label}</span>
  }

  const getAccountTypeBadge = (type) => {
    return type === 'vip' ? (
      <span className="badge bg-yellow-100 text-yellow-800">⭐ VIP</span>
    ) : (
      <span className="badge badge-info">Regular</span>
    )
  }

  const handleResetPassword = (customerId) => {
    alert(`Password reset email sent to customer ${customerId}`)
  }

  const handleDeactivate = (customerId) => {
    setCustomers(customers.map(c =>
      c.id === customerId ? { ...c, status: c.status === 'active' ? 'suspended' : 'active' } : c
    ))
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Customer Management</h1>
        <p className="text-muted">Manage all customer accounts and access</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-clover-100 flex items-center justify-center">
              <Shield className="w-6 h-6 text-clover-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-clover-600">{stats.active}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Suspended</p>
              <p className="text-2xl font-bold text-red-600">{stats.suspended}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
              <span className="text-2xl">⭐</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">VIP</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.vip}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <span className="text-lg font-bold text-purple-600">$</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Revenue</p>
              <p className="text-xl font-bold text-purple-600">${(stats.totalRevenue / 1000).toFixed(1)}K</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-input search-input--lg">
          <Search className="search-icon" />
          <input type="text" placeholder="Search customers by name, email, or phone..." />
        </div>
      </div>

      {/* Customers Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer, index) => (
                <motion.tr
                  key={customer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="transition-colors"
                >
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-clover-600 flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{customer.name}</p>
                        <p className="text-sm text-gray-500">Joined {customer.joinedDate}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="text-sm">
                      <div className="flex items-center text-gray-900 mb-1">
                        <Mail className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                        {customer.email}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Phone className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="text-sm">
                      <p className="font-semibold text-gray-900">{customer.totalOrders} orders</p>
                      <p className="text-gray-600">${customer.totalSpent} spent</p>
                      <p className="text-gray-500 text-xs mt-1">Last active: {customer.lastActive}</p>
                    </div>
                  </td>
                  <td>
                    {getAccountTypeBadge(customer.accountType)}
                  </td>
                  <td>
                    {getStatusBadge(customer.status)}
                  </td>
                  <td>
                    <div className="flex items-center space-x-2">
                      <button
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleResetPassword(customer.id)}
                        className="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
                        title="Reset Password"
                      >
                        <Lock className="w-4 h-4 text-yellow-600" />
                      </button>
                      <button
                        onClick={() => handleDeactivate(customer.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          customer.status === 'active'
                            ? 'hover:bg-red-50'
                            : 'hover:bg-clover-50'
                        }`}
                        title={customer.status === 'active' ? 'Suspend Account' : 'Activate Account'}
                      >
                        <XCircle className={`w-4 h-4 ${
                          customer.status === 'active' ? 'text-red-600' : 'text-clover-600'
                        }`} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

export default Customers

