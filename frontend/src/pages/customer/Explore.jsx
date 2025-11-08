import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, Star, Clock, MapPin, TrendingUp, Filter, SlidersHorizontal } from 'lucide-react'
import { useRestaurantsData } from '../../hooks/useCSVData'

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const { data: initialRestaurants, loading, error } = useRestaurantsData()
  const [restaurants, setRestaurants] = useState([])

  // Initialize restaurants from CSV data
  useEffect(() => {
    if (initialRestaurants && initialRestaurants.length > 0) {
      // Transform restaurant data to include additional fields needed for explore
      const transformedRestaurants = initialRestaurants.map(restaurant => ({
        ...restaurant,
        popular: restaurant.rating >= 4.7,
        deliveryFee: Math.floor(Math.random() * 3) + 2.49, // Random delivery fee
        reviews: Math.floor(restaurant.rating * 100) + Math.floor(Math.random() * 200)
      }))
      console.log('Restaurant data:', transformedRestaurants[0]) // Debug log
      setRestaurants(transformedRestaurants)
    }
  }, [initialRestaurants])

  const filters = ['All', 'Popular', 'Nearby', 'Top Rated', 'Fast Delivery']
  const cuisines = ['Italian', 'Asian', 'American', 'Mexican', 'Indian', 'Healthy', 'Desserts', 'Vegan']

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Explore Restaurants</h1>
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
          <h1 className="text-3xl font-bold mb-2">Explore Restaurants</h1>
          <p className="text-muted">Error loading restaurants: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Explore Restaurants</h1>
        <p className="text-muted">Discover amazing food near you</p>
      </div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-6"
      >
        <div className="flex items-center space-x-4">
          <div className="flex-1 search-input search-input--lg">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search restaurants, cuisines, or dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center space-x-2"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select className="input-field">
                  <option>Any Price</option>
                  <option>$ - Budget</option>
                  <option>$$ - Moderate</option>
                  <option>$$$ - Premium</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Time</label>
                <select className="input-field">
                  <option>Any Time</option>
                  <option>Under 30 mins</option>
                  <option>30-45 mins</option>
                  <option>45+ mins</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                <select className="input-field">
                  <option>Any Rating</option>
                  <option>4.5+ ⭐</option>
                  <option>4.0+ ⭐</option>
                  <option>3.5+ ⭐</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter.toLowerCase())}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedFilter === filter.toLowerCase()
                ? 'bg-clover-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {filter === 'Popular' && <TrendingUp className="w-4 h-4 inline mr-1" />}
            {filter}
          </button>
        ))}
      </div>

      {/* Cuisine Categories */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Browse by Cuisine</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {cuisines.map((cuisine, index) => (
            <motion.button
              key={cuisine}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 bg-white rounded-lg hover:shadow-md transition-all text-center"
            >
              <div className="text-3xl mb-2">
                {cuisine === 'Italian' && '🍕'}
                {cuisine === 'Asian' && '🍜'}
                {cuisine === 'American' && '🍔'}
                {cuisine === 'Mexican' && '🌮'}
                {cuisine === 'Indian' && '🍛'}
                {cuisine === 'Healthy' && '🥗'}
                {cuisine === 'Desserts' && '🍰'}
                {cuisine === 'Vegan' && '🥬'}
              </div>
              <p className="text-sm font-medium text-gray-900">{cuisine}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Restaurant Grid */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">All Restaurants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/customer/menu/${restaurant.id}`}>
                <div className="card p-0 overflow-hidden hover:shadow-xl transition-all cursor-pointer">
                  <div className="relative">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400'
                      }}
                    />
                    {restaurant.popular && (
                      <span className="absolute top-3 right-3 badge badge-success">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Popular
                      </span>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{restaurant.name}</h3>
                        <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                      </div>
                      <div className="flex items-center space-x-1 bg-gray-100 px-3 py-2 rounded-lg border">
                        <Star className="w-5 h-5 text-yellow-500 fill-current" />
                        <span className="font-bold text-lg text-gray-800">{restaurant.rating || 'N/A'}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-600 mt-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{restaurant.distance}</span>
                      </div>
                      <span className="font-medium">${restaurant.deliveryFee} delivery</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Explore

