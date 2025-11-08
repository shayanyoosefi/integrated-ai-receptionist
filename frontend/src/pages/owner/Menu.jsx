import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Upload, Search, ToggleLeft, ToggleRight, X } from 'lucide-react'
import { useMenuItemsData } from '../../hooks/useCSVData'

const Menu = () => {
  const { data: initialMenuItems, loading, error } = useMenuItemsData()
  const [menuItems, setMenuItems] = useState([])

  // Initialize menuItems from CSV data
  useEffect(() => {
    if (initialMenuItems && initialMenuItems.length > 0) {
      setMenuItems(initialMenuItems)
    }
  }, [initialMenuItems])

  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Mains',
    available: true,
    image: ''
  })

  const categories = ['Salads', 'Mains', 'Sides', 'Drinks', 'Desserts']

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item)
      setFormData(item)
    } else {
      setEditingItem(null)
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'Mains',
        available: true,
        image: ''
      })
    }
    setShowModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingItem) {
      setMenuItems(menuItems.map(item =>
        item.id === editingItem.id ? { ...formData, id: item.id } : item
      ))
    } else {
      setMenuItems([...menuItems, { ...formData, id: Date.now() }])
    }
    setShowModal(false)
  }

  const toggleAvailability = (id) => {
    setMenuItems(menuItems.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    ))
  }

  const deleteItem = (id) => {
    setMenuItems(menuItems.filter(item => item.id !== id))
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Restaurant Menu</h1>
          <p className="text-muted">Loading menu items...</p>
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
          <h1 className="text-3xl font-bold mb-2">Restaurant Menu</h1>
          <p className="text-muted">Error loading menu: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Restaurant Menu</h1>
          <p className="text-muted">Manage your menu items and pricing</p>
        </div>
        <button
          onClick={() => openModal()}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Menu Item</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <p className="stat-label mb-1">Total Items</p>
          <p className="stat-value">{menuItems.length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <p className="stat-label mb-1">Available</p>
          <p className="text-3xl font-bold text-clover-600">
            {menuItems.filter(i => i.available).length}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <p className="stat-label mb-1">Categories</p>
          <p className="stat-value">{categories.length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <p className="stat-label mb-1">Avg Price</p>
          <p className="stat-value">
            ${(menuItems.reduce((sum, item) => sum + item.price, 0) / menuItems.length).toFixed(2)}
          </p>
        </motion.div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-input search-input--lg">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search menu items..."
          />
        </div>
      </div>

      {/* Menu Items Table */}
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
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td>
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted max-w-xs truncate">{item.description}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-info">{item.category}</span>
                  </td>
                  <td>
                    <span className="font-semibold">${item.price.toFixed(2)}</span>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className="flex items-center space-x-2"
                    >
                      {item.available ? (
                        <>
                          <ToggleRight className="w-8 h-8 text-clover-600" />
                          <span className="badge badge-success">Available</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="w-8 h-8 text-muted" />
                          <span className="badge badge-danger">Unavailable</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal(item)}
                        className="p-2 hover:bg-clover-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-clover-600" />
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-50"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-600/50 backdrop-blur-sm"
            >
              <div className="p-8 border-b border-gray-600/30 flex items-center justify-between bg-gradient-to-r from-gray-800/80 via-gray-700/60 to-gray-800/80 rounded-t-3xl backdrop-blur-sm">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-clover-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">🍽️</span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-1">
                      {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
                    </h2>
                    <p className="text-gray-300 text-sm font-medium">
                      {editingItem ? 'Update your menu item details' : 'Create a new menu item for your restaurant'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-3 hover:bg-gray-600/50 rounded-2xl transition-all duration-300 hover:scale-110 hover:rotate-90 group"
                >
                  <X className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-3"
                >
                  <label className="block text-sm font-bold text-gray-100 mb-4 flex items-center group">
                    <div className="w-3 h-3 bg-gradient-to-r from-clover-400 to-green-500 rounded-full mr-3 shadow-lg group-hover:scale-110 transition-transform"></div>
                    <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">Item Name *</span>
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-4 bg-gray-800/50 border-2 border-gray-600/50 text-white placeholder-gray-400 rounded-2xl focus:ring-4 focus:ring-clover-500/30 focus:border-clover-500 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500/70"
                      placeholder="Enter item name..."
                      required
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-clover-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <label className="block text-sm font-bold text-gray-100 mb-4 flex items-center group">
                    <div className="w-3 h-3 bg-gradient-to-r from-clover-400 to-green-500 rounded-full mr-3 shadow-lg group-hover:scale-110 transition-transform"></div>
                    <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">Description *</span>
                  </label>
                  <div className="relative group">
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-4 bg-gray-800/50 border-2 border-gray-600/50 text-white placeholder-gray-400 resize-none rounded-2xl focus:ring-4 focus:ring-clover-500/30 focus:border-clover-500 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500/70"
                      rows="4"
                      placeholder="Describe your menu item..."
                      required
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-clover-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-2 gap-8"
                >
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-gray-100 mb-4 flex items-center group">
                      <div className="w-3 h-3 bg-gradient-to-r from-clover-400 to-green-500 rounded-full mr-3 shadow-lg group-hover:scale-110 transition-transform"></div>
                      <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">Price * ($)</span>
                    </label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-clover-400 font-bold text-lg">$</div>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                        className="w-full px-4 py-4 pl-12 bg-gray-800/50 border-2 border-gray-600/50 text-white placeholder-gray-400 rounded-2xl focus:ring-4 focus:ring-clover-500/30 focus:border-clover-500 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500/70"
                        placeholder="0.00"
                        required
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-clover-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-gray-100 mb-4 flex items-center group">
                      <div className="w-3 h-3 bg-gradient-to-r from-clover-400 to-green-500 rounded-full mr-3 shadow-lg group-hover:scale-110 transition-transform"></div>
                      <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">Category *</span>
                    </label>
                    <div className="relative group">
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-4 bg-gray-800/50 border-2 border-gray-600/50 text-white rounded-2xl focus:ring-4 focus:ring-clover-500/30 focus:border-clover-500 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500/70 appearance-none cursor-pointer"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat} className="bg-gray-800 text-white">{cat}</option>
                        ))}
                      </select>
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-clover-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3"
                >
                  <label className="block text-sm font-bold text-gray-100 mb-4 flex items-center group">
                    <div className="w-3 h-3 bg-gradient-to-r from-clover-400 to-green-500 rounded-full mr-3 shadow-lg group-hover:scale-110 transition-transform"></div>
                    <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">Image URL</span>
                  </label>
                  <div className="flex space-x-4">
                    <div className="relative group flex-1">
                      <input
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full px-4 py-4 bg-gray-800/50 border-2 border-gray-600/50 text-white placeholder-gray-400 rounded-2xl focus:ring-4 focus:ring-clover-500/30 focus:border-clover-500 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500/70"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-clover-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                    <button type="button" className="bg-gradient-to-r from-gray-700 to-gray-600 text-gray-200 hover:from-gray-600 hover:to-gray-500 flex items-center space-x-2 px-6 py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg">
                      <Upload className="w-5 h-5" />
                      <span className="font-semibold">Upload</span>
                    </button>
                  </div>
                  {formData.image && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 p-6 bg-gradient-to-br from-gray-800/80 to-gray-700/60 rounded-2xl border-2 border-dashed border-gray-500/50 backdrop-blur-sm"
                    >
                      <p className="text-sm text-gray-200 mb-4 font-semibold flex items-center">
                        <span className="w-2 h-2 bg-clover-400 rounded-full mr-2"></span>
                        Image Preview:
                      </p>
                      <div className="relative group">
                        <img
                          src={formData.image}
                          alt="Preview"
                          className="w-48 h-48 object-cover rounded-xl shadow-2xl group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-800/80 to-gray-700/60 rounded-2xl border border-gray-500/50 backdrop-blur-sm group hover:border-clover-500/50 transition-all duration-300"
                >
                  <div className="relative">
                    <input
                      type="checkbox"
                      id="available"
                      checked={formData.available}
                      onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                      className="w-6 h-6 text-clover-600 rounded-lg focus:ring-clover-500 focus:ring-4 bg-gray-700 border-gray-500"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-clover-500/20 to-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                  <label htmlFor="available" className="text-sm font-bold text-gray-100 flex items-center cursor-pointer group-hover:text-white transition-colors">
                    <div className="w-3 h-3 bg-gradient-to-r from-clover-400 to-green-500 rounded-full mr-3 shadow-lg group-hover:scale-110 transition-transform"></div>
                    <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">Available for ordering</span>
                  </label>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-end space-x-6 pt-8 border-t border-gray-600/30"
                >
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-10 py-4 bg-gradient-to-r from-gray-700 to-gray-600 text-gray-200 font-bold rounded-2xl hover:from-gray-600 hover:to-gray-500 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl group"
                  >
                    <span className="group-hover:scale-110 transition-transform">Cancel</span>
                  </button>
                  <button 
                    type="submit" 
                    className="px-10 py-4 bg-gradient-to-r from-clover-600 via-clover-500 to-green-600 text-white font-bold rounded-2xl hover:from-clover-700 hover:via-clover-600 hover:to-green-700 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-clover-500/25 group relative overflow-hidden"
                  >
                    <span className="relative z-10 group-hover:scale-110 transition-transform">
                      {editingItem ? 'Update Item' : 'Add Item'}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Menu

