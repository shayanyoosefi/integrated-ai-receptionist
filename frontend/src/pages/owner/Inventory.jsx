import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, AlertTriangle, TrendingDown, Plus, Minus, Search } from 'lucide-react'
import { useInventoryData } from '../../hooks/useCSVData'

const Inventory = () => {
  const { inventory: initialInventory, lowStock, criticalStock, loading, error } = useInventoryData()
  const [inventory, setInventory] = useState([])

  // Initialize inventory from CSV data
  useEffect(() => {
    if (initialInventory && initialInventory.length > 0) {
      setInventory(initialInventory)
    }
  }, [initialInventory])

  const updateQuantity = (id, change) => {
    setInventory(inventory.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + change)
        let status = 'good'
        if (newQuantity === 0) status = 'out'
        else if (newQuantity < item.minQuantity * 0.5) status = 'critical'
        else if (newQuantity < item.minQuantity) status = 'low'
        
        return { ...item, quantity: newQuantity, status, lastUpdated: 'Just now' }
      }
      return item
    }))
  }

  const getStatusBadge = (status) => {
    const config = {
      good: { label: 'In Stock', color: 'badge-success' },
      low: { label: 'Low Stock', color: 'badge-warning' },
      critical: { label: 'Critical', color: 'badge-danger' },
      out: { label: 'Out of Stock', color: 'badge-danger' }
    }
    const { label, color } = config[status]
    return <span className={`badge ${color}`}>{label}</span>
  }

  const stats = {
    total: inventory.length,
    low: inventory.filter(i => i.status === 'low').length,
    critical: inventory.filter(i => i.status === 'critical' || i.status === 'out').length,
    good: inventory.filter(i => i.status === 'good').length
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Inventory Management</h1>
          <p className="text-muted">Loading inventory...</p>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-clover-600"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Inventory Management</h1>
          <p className="text-muted">Error loading inventory: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Inventory Management</h1>
        <p className="text-muted">Track and manage your ingredient stock levels</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Items</p>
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
              <Package className="w-6 h-6 text-clover-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">In Stock</p>
              <p className="text-2xl font-bold text-clover-600">{stats.good}</p>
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
            <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.low}</p>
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
            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Critical</p>
              <p className="text-2xl font-bold text-red-600">{stats.critical}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Alerts */}
      {stats.critical > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-red-50 border-red-200 mb-6"
        >
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Low Stock Alert</h3>
              <p className="text-sm text-red-800">
                You have {stats.critical} item{stats.critical > 1 ? 's' : ''} that need immediate attention.
                Please restock to avoid service disruptions.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Search */}
      <div className="mb-6">
        <div className="search-input search-input--lg">
          <Search className="search-icon" />
          <input type="text" placeholder="Search inventory items..." />
        </div>
      </div>

      {/* Inventory Table */}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Min Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="transition-colors"
                >
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Package className="w-5 h-5 text-gray-600" />
                      </div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-info">{item.category}</span>
                  </td>
                  <td>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {item.quantity} {item.unit}
                      </p>
                      <div className="w-32 bg-gray-200 rounded-full h-1.5 mt-1">
                        <div
                          className={`h-1.5 rounded-full ${
                            item.status === 'good' ? 'bg-clover-600' :
                            item.status === 'low' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(100, (item.quantity / item.minQuantity) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="text-sm text-gray-600">
                    {item.minQuantity} {item.unit}
                  </td>
                  <td>
                    {getStatusBadge(item.status)}
                  </td>
                  <td className="text-sm text-gray-600">
                    {item.lastUpdated}
                  </td>
                  <td>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Minus className="w-4 h-4 text-red-600" />
                      </button>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 hover:bg-clover-50 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4 text-clover-600" />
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

export default Inventory

