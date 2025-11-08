import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Clock, CheckCircle, Truck, MapPin, ChevronRight } from 'lucide-react'
import { useOrdersData } from '../../hooks/useCSVData'

const Orders = () => {
  const [activeTab, setActiveTab] = useState('current')
  const { currentOrders, pastOrders, loading, error } = useOrdersData()

  const orders = {
    current: currentOrders,
    past: pastOrders
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: 'Pending', color: 'badge-warning', icon: Clock },
      preparing: { label: 'Preparing', color: 'badge-info', icon: Package },
      in_delivery: { label: 'In Delivery', color: 'badge-success', icon: Truck },
      completed: { label: 'Completed', color: 'badge-success', icon: CheckCircle }
    }

    const config = statusConfig[status]
    const Icon = config.icon

    return (
      <span className={`badge ${config.color} flex items-center space-x-1`}>
        <Icon className="w-3 h-3" />
        <span>{config.label}</span>
      </span>
    )
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Orders</h1>
          <p className="text-muted">Loading your orders...</p>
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
          <h1 className="text-3xl font-bold mb-2">My Orders</h1>
          <p className="text-muted">Error loading orders: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Orders</h1>
        <p className="text-muted">Track your current and past orders</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('current')}
          className={`tab ${activeTab === 'current' ? 'tab-active' : 'tab-inactive'}`}
        >
          Current Orders ({orders.current.length})
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`tab ${activeTab === 'past' ? 'tab-active' : 'tab-inactive'}`}
        >
          Past Orders ({orders.past.length})
        </button>
      </div>

      {/* Orders List */}
      <div className="grid gap-4">
        {orders[activeTab].map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card hover:shadow-lg cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold">{order.restaurant}</h3>
                  {getStatusBadge(order.status)}
                </div>
                <p className="text-sm text-muted">Order #{order.id} • {order.time}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">${order.total.toFixed(2)}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium mb-2">Items:</p>
                  <ul className="space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="text-sm flex items-center">
                        <span className="w-1.5 h-1.5 bg-clover-600 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {activeTab === 'current' && (
                  <div className="ml-4">
                    <div className="flex items-start space-x-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted mt-0.5" />
                      <div>
                        <p className="font-medium">Delivery to:</p>
                        <p className="text-muted">{order.address}</p>
                        <p className="text-clover-600 font-medium mt-1">
                          Est. {order.estimatedDelivery}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {activeTab === 'current' && (
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div className="flex-1 bg-slate-700 rounded-full h-2 mr-4">
                    <div
                      className="bg-clover-600 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: order.status === 'preparing' ? '33%' : order.status === 'in_delivery' ? '66%' : '100%'
                      }}
                    ></div>
                  </div>
                  <button className="btn-secondary flex items-center space-x-2 text-sm">
                    <span>Track Order</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'past' && (
              <div className="mt-4 flex justify-between items-center">
                <p className="text-sm text-muted">Completed: {order.completedAt}</p>
                <div className="flex space-x-2">
                  <button className="btn-secondary text-sm">Reorder</button>
                  <button className="btn-secondary text-sm">Review</button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Orders

