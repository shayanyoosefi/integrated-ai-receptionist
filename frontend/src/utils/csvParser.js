/**
 * CSV Parser Utility for AI Receptionist Dashboard
 * Handles loading and parsing CSV data files
 */

// Cache for loaded CSV data
const csvCache = new Map()

/**
 * Parse CSV string into array of objects
 * @param {string} csvText - Raw CSV text
 * @returns {Array} Array of objects with keys from header row
 */
function parseCSV(csvText) {
  const lines = csvText.trim().split('\n')
  if (lines.length < 2) return []
  
  const headers = lines[0].split(',').map(h => h.trim())
  const data = []
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim())
    const row = {}
    
    headers.forEach((header, index) => {
      let value = values[index] || ''
      
      // Parse numeric values
      if (value && !isNaN(value) && value !== '') {
        value = parseFloat(value)
      }
      
      // Parse boolean values
      if (value === 'true') value = true
      if (value === 'false') value = false
      
      // Parse array values (comma-separated strings in quotes)
      if (value && typeof value === 'string' && value.includes('"')) {
        value = value.replace(/"/g, '').split(', ').map(item => item.trim())
      }
      
      row[header] = value
    })
    
    data.push(row)
  }
  
  return data
}

/**
 * Load CSV file from public/data directory
 * @param {string} filename - CSV filename without extension
 * @returns {Promise<Array>} Parsed CSV data
 */
export async function loadCSV(filename) {
  // Check cache first
  if (csvCache.has(filename)) {
    return csvCache.get(filename)
  }
  
  try {
    const response = await fetch(`/data/${filename}.csv`)
    if (!response.ok) {
      throw new Error(`Failed to load ${filename}.csv: ${response.statusText}`)
    }
    
    const csvText = await response.text()
    const data = parseCSV(csvText)
    
    // Cache the result
    csvCache.set(filename, data)
    
    return data
  } catch (error) {
    console.error(`Error loading CSV file ${filename}:`, error)
    return []
  }
}

/**
 * Load multiple CSV files in parallel
 * @param {Array<string>} filenames - Array of CSV filenames
 * @returns {Promise<Object>} Object with filename as key and data as value
 */
export async function loadMultipleCSV(filenames) {
  const promises = filenames.map(async (filename) => {
    const data = await loadCSV(filename)
    return { filename, data }
  })
  
  const results = await Promise.all(promises)
  
  return results.reduce((acc, { filename, data }) => {
    acc[filename] = data
    return acc
  }, {})
}

/**
 * Clear CSV cache (useful for development)
 */
export function clearCSVCache() {
  csvCache.clear()
}

/**
 * Get cached data without loading
 * @param {string} filename - CSV filename
 * @returns {Array|null} Cached data or null
 */
export function getCachedCSV(filename) {
  return csvCache.get(filename) || null
}

/**
 * Preload all CSV files for better performance
 * @returns {Promise<Object>} All loaded CSV data
 */
export async function preloadAllCSV() {
  const csvFiles = [
    'orders',
    'restaurants', 
    'customers',
    'menu_items',
    'inventory',
    'feedbacks',
    'favorite_restaurants',
    'combos',
    'analytics_data'
  ]
  
  return await loadMultipleCSV(csvFiles)
}

// Export individual loaders for convenience
export const loadOrders = () => loadCSV('orders')
export const loadRestaurants = () => loadCSV('restaurants')
export const loadCustomers = () => loadCSV('customers')
export const loadMenuItems = () => loadCSV('menu_items')
export const loadInventory = () => loadCSV('inventory')
export const loadFeedbacks = () => loadCSV('feedbacks')
export const loadFavoriteRestaurants = () => loadCSV('favorite_restaurants')
export const loadCombos = () => loadCSV('combos')
export const loadAnalyticsData = () => loadCSV('analytics_data')
