import React from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, DollarSign, ShoppingBag, Heart } from 'lucide-react'

const Analytics = () => {
  const stats = [
    { label: 'Total Orders', value: '47', change: '+12%', icon: ShoppingBag, color: 'clover' },
    { label: 'Total Spent', value: '$1,847', change: '+23%', icon: DollarSign, color: 'blue' },
    { label: 'Avg Order Value', value: '$39.30', change: '+8%', icon: TrendingUp, color: 'purple' },
    { label: 'Favorite Places', value: '8', change: '+2', icon: Heart, color: 'red' }
  ]

  const monthlyOrders = [
    { month: 'Jan', orders: 8 },
    { month: 'Feb', orders: 12 },
    { month: 'Mar', orders: 15 },
    { month: 'Apr', orders: 10 },
    { month: 'May', orders: 18 },
    { month: 'Jun', orders: 22 }
  ]

  const spendingData = [
    { month: 'Jan', amount: 240 },
    { month: 'Feb', amount: 380 },
    { month: 'Mar', amount: 520 },
    { month: 'Apr', amount: 310 },
    { month: 'May', amount: 680 },
    { month: 'Jun', amount: 847 }
  ]

  const topRestaurants = [
    { name: 'The Green Kitchen', orders: 12, value: 420 },
    { name: 'Sushi Master', orders: 9, value: 380 },
    { name: 'Pizza Paradise', orders: 8, value: 290 },
    { name: 'Burger Heaven', orders: 7, value: 245 },
    { name: 'Thai Express', orders: 5, value: 180 }
  ]

  const cuisinePreference = [
    { name: 'Italian', value: 30 },
    { name: 'Asian', value: 25 },
    { name: 'American', value: 20 },
    { name: 'Healthy', value: 15 },
    { name: 'Others', value: 10 }
  ]

  const COLORS = ['#16a34a', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Track your ordering habits and preferences</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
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
                <span className="text-sm font-medium text-clover-600">{stat.change}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Order Frequency */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Frequency</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyOrders}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#16a34a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Spending Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={spendingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#16a34a" strokeWidth={3} dot={{ fill: '#16a34a', r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Restaurants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Restaurants</h3>
          <div className="space-y-4">
            {topRestaurants.map((restaurant, index) => (
              <div key={restaurant.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-clover-100 flex items-center justify-center">
                    <span className="text-clover-700 font-semibold text-sm">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{restaurant.name}</p>
                    <p className="text-sm text-gray-500">{restaurant.orders} orders</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">${restaurant.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cuisine Preference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cuisine Preference</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={cuisinePreference}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {cuisinePreference.map((entry, index) => (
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

