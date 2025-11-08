import { useState, useEffect } from 'react'
import { loadCSV } from '../utils/csvParser'

/**
 * Custom hook for loading CSV data with loading states
 * @param {string} filename - CSV filename without extension
 * @param {Array} dependencies - Dependencies array for re-fetching
 * @returns {Object} { data, loading, error, refetch }
 */
export function useCSVData(filename, dependencies = []) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const csvData = await loadCSV(filename)
      setData(csvData)
    } catch (err) {
      setError(err.message)
      console.error(`Error loading ${filename}:`, err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, dependencies)

  return {
    data,
    loading,
    error,
    refetch: fetchData
  }
}

/**
 * Hook for loading multiple CSV files
 * @param {Array<string>} filenames - Array of CSV filenames
 * @param {Array} dependencies - Dependencies array for re-fetching
 * @returns {Object} { data, loading, error, refetch }
 */
export function useMultipleCSVData(filenames, dependencies = []) {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const promises = filenames.map(async (filename) => {
        const csvData = await loadCSV(filename)
        return { filename, data: csvData }
      })
      
      const results = await Promise.all(promises)
      const dataObj = results.reduce((acc, { filename, data }) => {
        acc[filename] = data
        return acc
      }, {})
      
      setData(dataObj)
    } catch (err) {
      setError(err.message)
      console.error('Error loading multiple CSV files:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, dependencies)

  return {
    data,
    loading,
    error,
    refetch: fetchData
  }
}

/**
 * Hook for orders data with current/past separation
 * @returns {Object} { currentOrders, pastOrders, loading, error, refetch }
 */
export function useOrdersData() {
  const { data: orders, loading, error, refetch } = useCSVData('orders')
  
  const currentOrders = orders.filter(order => 
    order.status === 'preparing' || order.status === 'in_delivery'
  )
  
  const pastOrders = orders.filter(order => 
    order.status === 'completed'
  )
  
  return {
    currentOrders,
    pastOrders,
    loading,
    error,
    refetch
  }
}

/**
 * Hook for restaurant data with filtering
 * @returns {Object} { restaurants, loading, error, refetch }
 */
export function useRestaurantsData() {
  return useCSVData('restaurants')
}

/**
 * Hook for customer data with stats
 * @returns {Object} { customers, stats, loading, error, refetch }
 */
export function useCustomersData() {
  const { data: customers, loading, error, refetch } = useCSVData('customers')
  
  const stats = {
    total: customers.length,
    vip: customers.filter(c => c.status === 'vip').length,
    regular: customers.filter(c => c.status === 'regular').length,
    new: customers.filter(c => c.status === 'new').length,
    totalSpent: customers.reduce((sum, c) => sum + c.totalSpent, 0),
    avgOrderValue: customers.length > 0 
      ? customers.reduce((sum, c) => sum + c.avgOrderValue, 0) / customers.length 
      : 0
  }
  
  return {
    customers,
    stats,
    loading,
    error,
    refetch
  }
}

/**
 * Hook for menu items data
 * @returns {Object} { menuItems, loading, error, refetch }
 */
export function useMenuItemsData() {
  return useCSVData('menu_items')
}

/**
 * Hook for inventory data with status filtering
 * @returns {Object} { inventory, lowStock, criticalStock, loading, error, refetch }
 */
export function useInventoryData() {
  const { data: inventory, loading, error, refetch } = useCSVData('inventory')
  
  const lowStock = inventory.filter(item => item.status === 'low')
  const criticalStock = inventory.filter(item => item.status === 'critical')
  
  return {
    inventory,
    lowStock,
    criticalStock,
    loading,
    error,
    refetch
  }
}

/**
 * Hook for feedbacks data with filtering
 * @returns {Object} { feedbacks, loading, error, refetch }
 */
export function useFeedbacksData() {
  return useCSVData('feedbacks')
}

/**
 * Hook for favorite restaurants data
 * @returns {Object} { favorites, loading, error, refetch }
 */
export function useFavoriteRestaurantsData() {
  return useCSVData('favorite_restaurants')
}

/**
 * Hook for combos data
 * @returns {Object} { combos, activeCombos, loading, error, refetch }
 */
export function useCombosData() {
  const { data: combos, loading, error, refetch } = useCSVData('combos')
  
  const activeCombos = combos.filter(combo => combo.active)
  
  return {
    combos,
    activeCombos,
    loading,
    error,
    refetch
  }
}

/**
 * Hook for analytics data
 * @returns {Object} { analyticsData, loading, error, refetch }
 */
export function useAnalyticsData() {
  return useCSVData('analytics_data')
}
