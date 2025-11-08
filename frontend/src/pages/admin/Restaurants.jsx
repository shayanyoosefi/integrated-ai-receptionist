import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Store, Search, CheckCircle, XCircle, Clock, Eye, Edit2, TrendingUp } from 'lucide-react'
import { useRestaurantsData } from '../../hooks/useCSVData'

const Restaurants = () => {
  const [selectedTab, setSelectedTab] = useState('all')
  const { data: initialRestaurants, loading, error } = useRestaurantsData()
  const [restaurants, setRestaurants] = useState([])

  // Initialize restaurants from CSV data
  useEffect(() => {
    if (initialRestaurants && initialRestaurants.length > 0) {
      setRestaurants(initialRestaurants)
    }
  }, [initialRestaurants])

  const filteredRestaurants = selectedTab === 'all'
    ? restaurants
    : restaurants.filter(r => r.status === selectedTab)

  const stats = {
    total: restaurants.length,
    approved: restaurants.filter(r => r.status === 'approved').length,
    pending: restaurants.filter(r => r.status === 'pending').length,
    suspended: restaurants.filter(r => r.status === 'suspended').length,
    totalRevenue: restaurants.reduce((sum, r) => sum + r.revenue, 0)
  }

  const getStatusBadge = (status) => {
    const config = {
      approved: { label: 'Approved', color: 'badge-success', icon: CheckCircle },
      pending: { label: 'Pending Review', color: 'badge-warning', icon: Clock },
      suspended: { label: 'Suspended', color: 'badge-danger', icon: XCircle }
    }
    const { label, color, icon: Icon } = config[status]
    return (
      <span className={`badge ${color} flex items-center space-x-1`}>
        <Icon className="w-3 h-3" />
        <span>{label}</span>
      </span>
    )
  }

  const handleStatusChange = (id, newStatus) => {
    alert(`Restaurant ${id} status changed to: ${newStatus}`)
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Restaurant Management</h1>
          <p className="text-muted">Loading restaurants...</p>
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
          <h1 className="text-3xl font-bold mb-2">Restaurant Management</h1>
          <p className="text-muted">Error loading restaurants: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Restaurant Management</h1>
        <p className="text-muted">Manage all registered restaurants and their status</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="stat-card">
            <div className="stat-icon bg-blue-100">
              <Store className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total</p>
              <p className="stat-value">{stats.total}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="stat-card">
            <div className="stat-icon bg-clover-100">
              <CheckCircle className="w-6 h-6 text-clover-600" />
            </div>
            <div>
              <p className="stat-label">Approved</p>
              <p className="text-2xl font-bold text-clover-600">{stats.approved}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="stat-card">
            <div className="stat-icon bg-yellow-100">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="stat-label">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="stat-card">
            <div className="stat-icon bg-red-100">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="stat-label">Suspended</p>
              <p className="text-2xl font-bold text-red-600">{stats.suspended}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="stat-card">
            <div className="stat-icon bg-purple-100">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Revenue</p>
              <p className="text-xl font-bold text-purple-600">${(stats.totalRevenue / 1000).toFixed(0)}K</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-6">
        {['all', 'approved', 'pending', 'suspended'].map(tab => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`tab capitalize ${selectedTab === tab ? 'tab-active' : 'tab-inactive'}`}
          >
            {tab} ({tab === 'all' ? stats.total : stats[tab]})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-input">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search restaurants by name, owner, or cuisine..."
          />
        </div>
      </div>

      {/* Restaurants Table */}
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
                <th>Restaurant</th>
                <th>Owner Info</th>
                <th>Performance</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRestaurants.map((restaurant, index) => (
                <motion.tr
                  key={restaurant.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg bg-clover-100 flex items-center justify-center">
                        <Store className="w-6 h-6 text-clover-600" />
                      </div>
                      <div>
                        <p className="font-medium">{restaurant.name}</p>
                        <p className="text-sm text-muted">{restaurant.cuisine}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="text-sm">
                      <p className="font-medium">{restaurant.owner}</p>
                      <p className="text-muted">{restaurant.email}</p>
                      <p className="text-muted">{restaurant.phone}</p>
                    </div>
                  </td>
                  <td>
                    {restaurant.status === 'approved' ? (
                      <div className="text-sm">
                        <div className="flex items-center space-x-1 mb-1">
                          <span className="text-muted">Revenue:</span>
                          <span className="font-semibold">${restaurant.revenue.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1 mb-1">
                          <span className="text-muted">Orders:</span>
                          <span className="font-semibold">{restaurant.orders}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="text-muted">Rating:</span>
                          <span className="font-semibold text-yellow-600">⭐ {restaurant.rating}</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-muted">N/A</span>
                    )}
                  </td>
                  <td>
                    {getStatusBadge(restaurant.status)}
                  </td>
                  <td className="text-sm text-muted">
                    {restaurant.joinedDate}
                  </td>
                  <td>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                      {restaurant.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusChange(restaurant.id, 'approved')}
                            className="p-2 hover:bg-clover-50 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <CheckCircle className="w-4 h-4 text-clover-600" />
                          </button>
                          <button
                            onClick={() => handleStatusChange(restaurant.id, 'suspended')}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4 text-red-600" />
                          </button>
                        </>
                      )}
                      {restaurant.status === 'approved' && (
                        <button
                          onClick={() => handleStatusChange(restaurant.id, 'suspended')}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Suspend"
                        >
                          <XCircle className="w-4 h-4 text-red-600" />
                        </button>
                      )}
                      {restaurant.status === 'suspended' && (
                        <button
                          onClick={() => handleStatusChange(restaurant.id, 'approved')}
                          className="p-2 hover:bg-clover-50 rounded-lg transition-colors"
                          title="Reactivate"
                        >
                          <CheckCircle className="w-4 h-4 text-clover-600" />
                        </button>
                      )}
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

export default Restaurants

