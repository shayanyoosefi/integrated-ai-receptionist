import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { Search, Plus, Minus, ShoppingCart, Star, Clock, MapPin } from 'lucide-react'

const RestaurantMenu = () => {
  const { restaurantId } = useParams()
  const [cart, setCart] = useState({})
  const [selectedCategory, setSelectedCategory] = useState('all')

  const restaurant = {
    name: 'The Green Kitchen',
    description: 'Fresh, organic, and healthy meals',
    rating: 4.8,
    reviews: 342,
    deliveryTime: '25-35 min',
    location: '2.3 km away',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'
  }

  const categories = ['All', 'Salads', 'Mains', 'Sides', 'Drinks', 'Desserts']

  const menuItems = [
    {
      id: 1,
      name: 'Caesar Salad',
      description: 'Romaine lettuce, parmesan, croutons, caesar dressing',
      price: 12.50,
      category: 'Salads',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
      popular: true
    },
    {
      id: 2,
      name: 'Grilled Chicken Bowl',
      description: 'Quinoa, grilled chicken, roasted vegetables, tahini sauce',
      price: 15.00,
      category: 'Mains',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      popular: true
    },
    {
      id: 3,
      name: 'Green Smoothie',
      description: 'Spinach, banana, mango, almond milk, chia seeds',
      price: 7.50,
      category: 'Drinks',
      image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400'
    },
    {
      id: 4,
      name: 'Avocado Toast',
      description: 'Sourdough bread, smashed avocado, cherry tomatoes, feta',
      price: 11.00,
      category: 'Mains',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400',
      popular: true
    },
    {
      id: 5,
      name: 'Sweet Potato Fries',
      description: 'Crispy sweet potato fries with garlic aioli',
      price: 6.50,
      category: 'Sides',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400'
    },
    {
      id: 6,
      name: 'Acai Bowl',
      description: 'Acai, granola, fresh berries, coconut flakes, honey',
      price: 13.00,
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400'
    }
  ]

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category.toLowerCase() === selectedCategory)

  const addToCart = (itemId) => {
    setCart({ ...cart, [itemId]: (cart[itemId] || 0) + 1 })
  }

  const removeFromCart = (itemId) => {
    const newCart = { ...cart }
    if (newCart[itemId] > 1) {
      newCart[itemId]--
    } else {
      delete newCart[itemId]
    }
    setCart(newCart)
  }

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  }

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [itemId, qty]) => {
      const item = menuItems.find(i => i.id === parseInt(itemId))
      return sum + (item?.price || 0) * qty
    }, 0)
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Restaurant Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-6 overflow-hidden"
      >
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full md:w-64 h-48 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-muted mb-4">{restaurant.description}</p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="font-semibold">{restaurant.rating}</span>
                <span className="text-gray-500">({restaurant.reviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{restaurant.location}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Menu Section */}
        <div className="lg:col-span-2">
          {/* Search and Categories */}
          <div className="mb-6">
            <div className="search-input mb-4">
              <Search className="search-icon" />
              <input type="text" placeholder="Search menu items..." />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category.toLowerCase())}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === category.toLowerCase()
                      ? 'bg-clover-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="space-y-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                        {item.popular && (
                          <span className="badge badge-success text-xs">Popular</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                    <p className="text-xl font-bold text-gray-900">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-muted">{item.category}</span>
                    
                    {cart[item.id] ? (
                      <div className="flex items-center space-x-3 bg-clover-50 rounded-lg px-3 py-1.5">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4 text-clover-600" />
                        </button>
                        <span className="font-semibold text-clover-900 w-8 text-center">
                          {cart[item.id]}
                        </span>
                        <button
                          onClick={() => addToCart(item.id)}
                          className="w-6 h-6 rounded-full bg-clover-600 hover:bg-clover-700 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(item.id)}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card sticky top-6"
          >
            <div className="flex items-center space-x-2 mb-4">
              <ShoppingCart className="w-5 h-5 text-clover-600" />
              <h3 className="text-lg font-semibold text-gray-900">Your Order</h3>
            </div>

            {getTotalItems() === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Your cart is empty</p>
                <p className="text-sm text-gray-400 mt-1">Add items to get started</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {Object.entries(cart).map(([itemId, quantity]) => {
                    const item = menuItems.find(i => i.id === parseInt(itemId))
                    if (!item) return null

                    return (
                      <div key={itemId} className="flex items-center justify-between py-2 border-b border-gray-100">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-500">${item.price.toFixed(2)} × {quantity}</p>
                        </div>
                        <p className="font-semibold text-gray-900">
                          ${(item.price * quantity).toFixed(2)}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">$3.99</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span className="text-clover-600">${(getTotalPrice() + 3.99).toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full btn-primary py-3 text-lg">
                  Checkout ({getTotalItems()} items)
                </button>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default RestaurantMenu

