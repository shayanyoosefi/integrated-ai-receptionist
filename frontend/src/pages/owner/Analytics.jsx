import React from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { DollarSign, TrendingUp, Users, ShoppingBag, ArrowUp, ArrowDown } from 'lucide-react'

const Analytics = () => {
  const stats = [
    { 
      label: 'Total Revenue', 
      value: '$24,580', 
      change: '+18.2%', 
      trend: 'up', 
      icon: DollarSign, 
      color: 'clover' 
    },
    { 
      label: 'Total Orders', 
      value: '487', 
      change: '+12.5%', 
      trend: 'up', 
      icon: ShoppingBag, 
      color: 'blue' 
    },
    { 
      label: 'New Customers', 
      value: '156', 
      change: '+8.3%', 
      trend: 'up', 
      icon: Users, 
      color: 'purple' 
    },
    { 
      label: 'Avg Order Value', 
      value: '$50.45', 
      change: '-2.1%', 
      trend: 'down', 
      icon: TrendingUp, 
      color: 'yellow' 
    }
  ]

  const revenueData = [
    { month: 'Jan', revenue: 18500, orders: 380 },
    { month: 'Feb', revenue: 20100, orders: 420 },
    { month: 'Mar', revenue: 19800, orders: 395 },
    { month: 'Apr', revenue: 22400, orders: 445 },
    { month: 'May', revenue: 23200, orders: 468 },
    { month: 'Jun', revenue: 24580, orders: 487 }
  ]

  const topSellingItems = [
    { name: 'Grilled Chicken Bowl', orders: 156, revenue: 2340 },
    { name: 'Caesar Salad', orders: 142, revenue: 1775 },
    { name: 'Green Smoothie', orders: 128, revenue: 960 },
    { name: 'Avocado Toast', orders: 98, revenue: 1078 },
    { name: 'Sweet Potato Fries', orders: 87, revenue: 566 }
  ]

  const customerVisits = [
    { day: 'Mon', visits: 65 },
    { day: 'Tue', visits: 72 },
    { day: 'Wed', visits: 58 },
    { day: 'Thu', visits: 85 },
    { day: 'Fri', visits: 95 },
    { day: 'Sat', visits: 112 },
    { day: 'Sun', visits: 88 }
  ]

  const ordersByTime = [
    { name: 'Breakfast', value: 25 },
    { name: 'Lunch', value: 40 },
    { name: 'Dinner', value: 30 },
    { name: 'Late Night', value: 5 }
  ]

  const COLORS = ['#16a34a', '#3b82f6', '#f59e0b', '#8b5cf6']

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Restaurant Analytics</h1>
        <p className="text-gray-600">Track your restaurant's performance and insights</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const TrendIcon = stat.trend === 'up' ? ArrowUp : ArrowDown
          
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <span className={`flex items-center text-sm font-medium ${
                  stat.trend === 'up' ? 'text-clover-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="w-4 h-4 mr-1" />
                  {stat.change}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Revenue and Orders Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#16a34a" 
                strokeWidth={3} 
                dot={{ fill: '#16a34a', r: 6 }}
                name="Revenue ($)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Visits</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={customerVisits}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="visits" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top Selling Items and Order Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Items</h3>
          <div className="space-y-4">
            {topSellingItems.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <div className="w-8 h-8 rounded-full bg-clover-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-clover-700 font-semibold text-sm">{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.orders} orders</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900 ml-4">${item.revenue}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Orders by Time Period</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ordersByTime}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {ordersByTime.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}

export default Analytics

