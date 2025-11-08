import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Star, Clock, MapPin, ShoppingBag, ArrowRight } from 'lucide-react'
import { useFavoriteRestaurantsData } from '../../hooks/useCSVData'

const FavoriteRestaurants = () => {
  const { data: favorites, loading, error } = useFavoriteRestaurantsData()

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Heart className="w-8 h-8 text-red-500 mr-3 fill-current" />
            Favorite Restaurants
          </h1>
          <p className="text-gray-600">Loading your favorite restaurants...</p>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Heart className="w-8 h-8 text-red-500 mr-3 fill-current" />
            Favorite Restaurants
          </h1>
          <p className="text-gray-600">Error loading favorites: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <Heart className="w-8 h-8 text-red-500 mr-3 fill-current" />
          Favorite Restaurants
        </h1>
        <p className="text-gray-600">Your most loved places to order from</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <Heart className="w-6 h-6 text-red-600 fill-current" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Favorites</p>
              <p className="text-2xl font-bold text-gray-900">{favorites.length}</p>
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
            <div className="w-12 h-12 rounded-full bg-clover-100 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-clover-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Orders from Favorites</p>
              <p className="text-2xl font-bold text-gray-900">
                {favorites.reduce((sum, f) => sum + f.totalOrders, 0)}
              </p>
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
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Star className="w-6 h-6 text-blue-600 fill-current" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-900">
                {(favorites.reduce((sum, f) => sum + f.rating, 0) / favorites.length).toFixed(1)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Favorites Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {favorites.map((restaurant, index) => (
          <motion.div
            key={restaurant.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="card hover:shadow-xl transition-all"
          >
            <div className="flex gap-4">
              <div className="relative">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-40 h-40 object-cover rounded-lg"
                />
                <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                  <Heart className="w-5 h-5 text-red-500 fill-current" />
                </button>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{restaurant.name}</h3>
                    <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                  </div>
                  <div className="flex items-center space-x-1 bg-gray-100 px-3 py-2 rounded-lg border">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-bold text-lg text-gray-800">{restaurant.rating}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-xs text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{restaurant.distance}</span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <p className="text-xs font-medium text-gray-700 mb-1">Your Favorites:</p>
                  <div className="flex flex-wrap gap-1">
                    {restaurant.favoriteItems.map((item) => (
                      <span key={item} className="badge badge-info text-xs">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    <span className="font-medium text-gray-700">{restaurant.totalOrders} orders</span>
                    {' • '}
                    Last order: {restaurant.lastOrder}
                  </div>
                  <Link
                    to={`/customer/menu/${restaurant.id}`}
                    className="btn-primary text-sm flex items-center space-x-1"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {favorites.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card text-center py-16"
        >
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Favorites Yet</h3>
          <p className="text-gray-600 mb-6">Start exploring and add your favorite restaurants!</p>
          <Link to="/customer/explore" className="btn-primary inline-flex items-center space-x-2">
            <span>Explore Restaurants</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      )}
    </div>
  )
}

export default FavoriteRestaurants

