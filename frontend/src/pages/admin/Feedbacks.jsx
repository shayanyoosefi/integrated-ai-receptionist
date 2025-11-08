import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Search, Star, ThumbsUp, ThumbsDown, Smile, Frown, Meh, Filter } from 'lucide-react'

const Feedbacks = () => {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedSentiment, setSelectedSentiment] = useState('all')

  const feedbacks = [
    {
      id: 1,
      type: 'customer',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      subject: 'Excellent service and food quality',
      message: 'I absolutely love The Green Kitchen! The food is always fresh and the delivery is super fast. The AI receptionist was very helpful in answering my questions about allergens.',
      rating: 5,
      sentiment: 'positive',
      restaurant: 'The Green Kitchen',
      date: '2 hours ago',
      status: 'new'
    },
    {
      id: 2,
      type: 'restaurant',
      name: 'John Smith',
      email: 'john@greenkitchen.com',
      subject: 'Request for additional features',
      message: 'The platform is great, but I would love to see more analytics features, especially customer retention metrics and seasonal trend analysis.',
      rating: 4,
      sentiment: 'neutral',
      restaurant: 'The Green Kitchen',
      date: '5 hours ago',
      status: 'reviewed'
    },
    {
      id: 3,
      type: 'customer',
      name: 'Michael Chen',
      email: 'mchen@email.com',
      subject: 'Delivery was late',
      message: 'My order from Pizza Paradise was 30 minutes late. The food was still warm but I expected better timing.',
      rating: 3,
      sentiment: 'negative',
      restaurant: 'Pizza Paradise',
      date: '1 day ago',
      status: 'resolved'
    },
    {
      id: 4,
      type: 'customer',
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      subject: 'Amazing sushi!',
      message: 'Sushi Master never disappoints! The quality is consistently excellent and the presentation is beautiful. Highly recommend the tuna sashimi.',
      rating: 5,
      sentiment: 'positive',
      restaurant: 'Sushi Master',
      date: '1 day ago',
      status: 'reviewed'
    },
    {
      id: 5,
      type: 'restaurant',
      name: 'Maria Garcia',
      email: 'maria@pizzaparadise.com',
      subject: 'Inventory management issue',
      message: 'The inventory tracking system sometimes doesn\'t update in real-time. This causes issues when we run out of ingredients.',
      rating: 3,
      sentiment: 'negative',
      restaurant: 'Pizza Paradise',
      date: '2 days ago',
      status: 'new'
    },
    {
      id: 6,
      type: 'customer',
      name: 'David Kim',
      email: 'david.k@email.com',
      subject: 'Good but could be better',
      message: 'The food from Burger Heaven is decent, but I\'ve had better burgers elsewhere. The fries were excellent though.',
      rating: 3,
      sentiment: 'neutral',
      restaurant: 'Burger Heaven',
      date: '3 days ago',
      status: 'reviewed'
    },
    {
      id: 7,
      type: 'customer',
      name: 'Jessica Taylor',
      email: 'j.taylor@email.com',
      subject: 'AI agent was very helpful',
      message: 'I had a complex order with dietary restrictions and the AI receptionist handled it perfectly. Very impressed with the technology!',
      rating: 5,
      sentiment: 'positive',
      restaurant: 'The Green Kitchen',
      date: '4 days ago',
      status: 'resolved'
    }
  ]

  const filteredFeedbacks = feedbacks.filter(f => {
    const typeMatch = selectedFilter === 'all' || f.type === selectedFilter
    const sentimentMatch = selectedSentiment === 'all' || f.sentiment === selectedSentiment
    return typeMatch && sentimentMatch
  })

  const stats = {
    total: feedbacks.length,
    customer: feedbacks.filter(f => f.type === 'customer').length,
    restaurant: feedbacks.filter(f => f.type === 'restaurant').length,
    positive: feedbacks.filter(f => f.sentiment === 'positive').length,
    neutral: feedbacks.filter(f => f.sentiment === 'neutral').length,
    negative: feedbacks.filter(f => f.sentiment === 'negative').length,
    avgRating: (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
  }

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return <Smile className="w-5 h-5 text-green-600" />
      case 'negative':
        return <Frown className="w-5 h-5 text-red-600" />
      case 'neutral':
        return <Meh className="w-5 h-5 text-yellow-600" />
      default:
        return null
    }
  }

  const getSentimentBadge = (sentiment) => {
    const config = {
      positive: { label: 'Positive', color: 'badge-success' },
      neutral: { label: 'Neutral', color: 'badge-warning' },
      negative: { label: 'Negative', color: 'badge-danger' }
    }
    const { label, color } = config[sentiment]
    return <span className={`badge ${color}`}>{label}</span>
  }

  const getStatusBadge = (status) => {
    const config = {
      new: { label: 'New', color: 'badge-info' },
      reviewed: { label: 'Reviewed', color: 'badge-warning bg-yellow-100 text-yellow-800' },
      resolved: { label: 'Resolved', color: 'badge-success' }
    }
    const { label, color } = config[status]
    return <span className={`badge ${color}`}>{label}</span>
  }

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Feedback Management</h1>
        <p className="text-muted">Review and analyze customer and restaurant feedback</p>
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
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Feedback</p>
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
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <ThumbsUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Positive</p>
              <p className="text-2xl font-bold text-green-600">{stats.positive}</p>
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
              <ThumbsDown className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Negative</p>
              <p className="text-2xl font-bold text-red-600">{stats.negative}</p>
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
              <Star className="w-6 h-6 text-yellow-600 fill-current" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Rating</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.avgRating} / 5</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedFilter === 'all'
                ? 'bg-clover-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setSelectedFilter('customer')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedFilter === 'customer'
                ? 'bg-clover-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Customer ({stats.customer})
          </button>
          <button
            onClick={() => setSelectedFilter('restaurant')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedFilter === 'restaurant'
                ? 'bg-clover-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Restaurant ({stats.restaurant})
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={selectedSentiment}
            onChange={(e) => setSelectedSentiment(e.target.value)}
            className="input-field py-2"
          >
            <option value="all">All Sentiments</option>
            <option value="positive">Positive</option>
            <option value="neutral">Neutral</option>
            <option value="negative">Negative</option>
          </select>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-input search-input--lg">
          <Search className="search-icon" />
          <input type="text" placeholder="Search feedbacks by name, email, or message..." />
        </div>
      </div>

      {/* Feedbacks List */}
      <div className="space-y-4">
        {filteredFeedbacks.map((feedback, index) => (
          <motion.div
            key={feedback.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="card hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-clover-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-medium text-sm">
                    {feedback.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{feedback.name}</h3>
                    <span className={`badge ${
                      feedback.type === 'customer' ? 'badge-info' : 'bg-purple-100 text-purple-800'
                    } text-xs`}>
                      {feedback.type === 'customer' ? '👤 Customer' : '🍴 Restaurant'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{feedback.email}</p>
                  <p className="text-sm text-gray-500 mt-1">{feedback.restaurant} • {feedback.date}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                {getSentimentIcon(feedback.sentiment)}
                {getStatusBadge(feedback.status)}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{feedback.subject}</h4>
                {renderStars(feedback.rating)}
              </div>
              <p className="text-gray-700 leading-relaxed">{feedback.message}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                {getSentimentBadge(feedback.sentiment)}
              </div>
              <div className="flex space-x-2">
                <button className="btn-secondary text-sm">Mark as Reviewed</button>
                <button className="btn-primary text-sm">Respond</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredFeedbacks.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card text-center py-16"
        >
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Feedback Found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results</p>
        </motion.div>
      )}
    </div>
  )
}

export default Feedbacks

