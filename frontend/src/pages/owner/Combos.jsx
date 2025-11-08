import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Plus, Edit2, Trash2, X, Tag, Percent } from 'lucide-react'

const Combos = () => {
  const [combos, setCombos] = useState([
    {
      id: 1,
      name: 'Healthy Lunch Combo',
      description: 'Perfect balanced meal for a healthy lunch',
      items: ['Caesar Salad', 'Grilled Chicken Bowl', 'Green Smoothie'],
      regularPrice: 35.00,
      comboPrice: 29.99,
      discount: 14,
      active: true,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
    },
    {
      id: 2,
      name: 'Weekend Brunch Special',
      description: 'Start your weekend right with this delicious combo',
      items: ['Avocado Toast', 'Acai Bowl', 'Fresh Orange Juice'],
      regularPrice: 28.00,
      comboPrice: 24.99,
      discount: 11,
      active: true,
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400'
    },
    {
      id: 3,
      name: 'Family Feast',
      description: 'Great value meal for the whole family',
      items: ['2x Grilled Chicken Bowl', 'Caesar Salad', '2x Green Smoothie', 'Sweet Potato Fries'],
      regularPrice: 55.00,
      comboPrice: 45.99,
      discount: 16,
      active: false,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
    }
  ])

  const [showModal, setShowModal] = useState(false)
  const [editingCombo, setEditingCombo] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    items: [],
    regularPrice: '',
    comboPrice: '',
    active: true,
    image: ''
  })

  const availableItems = [
    'Caesar Salad',
    'Grilled Chicken Bowl',
    'Green Smoothie',
    'Avocado Toast',
    'Sweet Potato Fries',
    'Acai Bowl',
    'Fresh Orange Juice'
  ]

  const openModal = (combo = null) => {
    if (combo) {
      setEditingCombo(combo)
      setFormData(combo)
    } else {
      setEditingCombo(null)
      setFormData({
        name: '',
        description: '',
        items: [],
        regularPrice: '',
        comboPrice: '',
        active: true,
        image: ''
      })
    }
    setShowModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const discount = Math.round(((formData.regularPrice - formData.comboPrice) / formData.regularPrice) * 100)
    
    if (editingCombo) {
      setCombos(combos.map(combo =>
        combo.id === editingCombo.id ? { ...formData, id: combo.id, discount } : combo
      ))
    } else {
      setCombos([...combos, { ...formData, id: Date.now(), discount }])
    }
    setShowModal(false)
  }

  const deleteCombo = (id) => {
    setCombos(combos.filter(combo => combo.id !== id))
  }

  const toggleActive = (id) => {
    setCombos(combos.map(combo =>
      combo.id === id ? { ...combo, active: !combo.active } : combo
    ))
  }

  const toggleItemInForm = (item) => {
    if (formData.items.includes(item)) {
      setFormData({ ...formData, items: formData.items.filter(i => i !== item) })
    } else {
      setFormData({ ...formData, items: [...formData.items, item] })
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Combo Deals</h1>
          <p className="text-gray-600">Create special offers and meal combinations</p>
        </div>
        <button
          onClick={() => openModal()}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create Combo</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-clover-100 flex items-center justify-center">
              <Gift className="w-6 h-6 text-clover-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Combos</p>
              <p className="text-2xl font-bold text-gray-900">{combos.length}</p>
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
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Tag className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Combos</p>
              <p className="text-2xl font-bold text-blue-600">
                {combos.filter(c => c.active).length}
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
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <Percent className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Discount</p>
              <p className="text-2xl font-bold text-purple-600">
                {Math.round(combos.reduce((sum, c) => sum + c.discount, 0) / combos.length)}%
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Combos Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {combos.map((combo, index) => (
          <motion.div
            key={combo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card p-0 overflow-hidden"
          >
            <div className="relative">
              <img
                src={combo.image}
                alt={combo.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-3 right-3 flex space-x-2">
                <span className="badge badge-danger bg-red-500 text-white font-semibold">
                  {combo.discount}% OFF
                </span>
                {!combo.active && (
                  <span className="badge bg-gray-500 text-white">Inactive</span>
                )}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{combo.name}</h3>
                  <p className="text-sm text-gray-600">{combo.description}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-medium text-gray-700 mb-2">Includes:</p>
                <div className="flex flex-wrap gap-1">
                  {combo.items.map((item, idx) => (
                    <span key={idx} className="badge badge-info text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                <div>
                  <p className="text-sm text-gray-500 line-through">${combo.regularPrice.toFixed(2)}</p>
                  <p className="text-2xl font-bold text-clover-600">${combo.comboPrice.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">You save</p>
                  <p className="text-lg font-semibold text-green-600">
                    ${(combo.regularPrice - combo.comboPrice).toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => toggleActive(combo.id)}
                  className={`flex-1 py-2 px-3 rounded-lg font-medium transition-colors ${
                    combo.active
                      ? 'bg-clover-100 text-clover-700 hover:bg-clover-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {combo.active ? 'Active' : 'Inactive'}
                </button>
                <button
                  onClick={() => openModal(combo)}
                  className="p-2 hover:bg-clover-50 rounded-lg transition-colors"
                >
                  <Edit2 className="w-5 h-5 text-clover-600" />
                </button>
                <button
                  onClick={() => deleteCombo(combo.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-red-600" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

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
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingCombo ? 'Edit Combo Deal' : 'Create New Combo'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Combo Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-field resize-none"
                    rows="2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Items * (Choose at least 2)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableItems.map(item => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItemInForm(item)}
                        className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                          formData.items.includes(item)
                            ? 'border-clover-600 bg-clover-50 text-clover-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Regular Price * ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.regularPrice}
                      onChange={(e) => setFormData({ ...formData, regularPrice: parseFloat(e.target.value) })}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Combo Price * ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.comboPrice}
                      onChange={(e) => setFormData({ ...formData, comboPrice: parseFloat(e.target.value) })}
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                {formData.regularPrice && formData.comboPrice && (
                  <div className="p-4 bg-clover-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Discount:</span>
                      <span className="text-lg font-bold text-clover-600">
                        {Math.round(((formData.regularPrice - formData.comboPrice) / formData.regularPrice) * 100)}% OFF
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-medium text-gray-700">Savings:</span>
                      <span className="text-lg font-bold text-green-600">
                        ${(formData.regularPrice - formData.comboPrice).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://..."
                    className="input-field"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="active"
                    checked={formData.active}
                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                    className="w-4 h-4 text-clover-600 rounded focus:ring-clover-500"
                  />
                  <label htmlFor="active" className="text-sm font-medium text-gray-700">
                    Make this combo active immediately
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingCombo ? 'Update Combo' : 'Create Combo'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Combos

