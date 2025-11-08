import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, Mail, Phone, Star, TrendingUp, DollarSign, Calendar, Send } from 'lucide-react'

const Customers = () => {
  const [selectedCustomers, setSelectedCustomers] = useState([])

  const customers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 123-4567',
      totalOrders: 24,
      totalSpent: 1240,
      avgOrderValue: 51.67,
      lastOrder: '2 days ago',
      joined: 'Jan 2024',
      status: 'vip',
      favoriteItems: ['Caesar Salad', 'Grilled Chicken Bowl']
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'mchen@email.com',
      phone: '+1 (555) 234-5678',
      totalOrders: 18,
      totalSpent: 890,
      avgOrderValue: 49.44,
      lastOrder: '5 days ago',
      joined: 'Feb 2024',
      status: 'regular',
      favoriteItems: ['Green Smoothie', 'Avocado Toast']
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '+1 (555) 345-6789',
      totalOrders: 31,
      totalSpent: 1680,
      avgOrderValue: 54.19,
      lastOrder: '1 day ago',
      joined: 'Dec 2023',
      status: 'vip',
      favoriteItems: ['Sushi Roll', 'Miso Soup']
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david.k@email.com',
      phone: '+1 (555) 456-7890',
      totalOrders: 8,
      totalSpent: 420,
      avgOrderValue: 52.50,
      lastOrder: '1 week ago',
      joined: 'Mar 2024',
      status: 'new',
      favoriteItems: ['Burger', 'Fries']
    },
    {
      id: 5,
      name: 'Jessica Taylor',
      email: 'j.taylor@email.com',
      phone: '+1 (555) 567-8901',
      totalOrders: 15,
      totalSpent: 725,
      avgOrderValue: 48.33,
      lastOrder: '4 days ago',
      joined: 'Jan 2024',
      status: 'regular',
      favoriteItems: ['Pizza', 'Garlic Bread']
    }
  ]

  const stats = {
    total: customers.length,
    vip: customers.filter(c => c.status === 'vip').length,
    regular: customers.filter(c => c.status === 'regular').length,
    new: customers.filter(c => c.status === 'new').length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0),
    avgOrderValue: customers.reduce((sum, c) => sum + c.avgOrderValue, 0) / customers.length
  }

  const getStatusBadge = (status) => {
    const config = {
      vip: { label: '⭐ VIP', color: 'badge-warning bg-yellow-100 text-yellow-800' },
      regular: { label: 'Regular', color: 'badge-info' },
      new: { label: 'New', color: 'badge-success' }
    }
    const { label, color } = config[status]
    return <span className={`badge ${color}`}>{label}</span>
  }

  const toggleSelectCustomer = (id) => {
    if (selectedCustomers.includes(id)) {
      setSelectedCustomers(selectedCustomers.filter(cid => cid !== id))
    } else {
      setSelectedCustomers([...selectedCustomers, id])
    }
  }

  const selectAll = () => {
    if (selectedCustomers.length === customers.length) {
      setSelectedCustomers([])
    } else {
      setSelectedCustomers(customers.map(c => c.id))
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Customer Management</h1>
        <p className="text-muted">View and manage your customer base</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
              <p className="text-sm text-gray-600">Total Customers</p>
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
            <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">VIP Customers</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.vip}</p>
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
            <div className="w-12 h-12 rounded-lg bg-clover-100 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-clover-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-clover-600">${stats.totalRevenue.toLocaleString()}</p>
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
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-purple-600">${stats.avgOrderValue.toFixed(2)}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex-1 search-input">
          <Search className="search-icon" />
          <input type="text" placeholder="Search customers by name, email, or phone..." />
        </div>
        
        {selectedCustomers.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-primary flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send Promotion ({selectedCustomers.length})</span>
          </motion.button>
        )}
      </div>

      {/* Customers Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedCustomers.length === customers.length}
                    onChange={selectAll}
                    className="w-4 h-4 text-clover-600 rounded focus:ring-clover-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Order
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
                  className={`transition-colors ${
                    selectedCustomers.includes(customer.id) ? 'row-selected' : ''
                  }`}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedCustomers.includes(customer.id)}
                      onChange={() => toggleSelectCustomer(customer.id)}
                      className="w-4 h-4 text-clover-600 rounded focus:ring-clover-500"
                    />
                  </td>
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-clover-600 flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{customer.name}</p>
                        <p className="text-sm text-gray-500 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          Joined {customer.joined}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="text-sm">
                      <div className="flex items-center text-gray-900 mb-1">
                        <Mail className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                        {customer.email}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Phone className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="font-semibold text-gray-900">{customer.totalOrders}</p>
                      <p className="text-xs text-gray-500">orders</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="font-semibold text-gray-900">${customer.totalSpent}</p>
                      <p className="text-xs text-gray-500">${customer.avgOrderValue.toFixed(2)} avg</p>
                    </div>
                  </td>
                  <td>
                    {getStatusBadge(customer.status)}
                  </td>
                  <td className="text-sm text-gray-600">
                    {customer.lastOrder}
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

