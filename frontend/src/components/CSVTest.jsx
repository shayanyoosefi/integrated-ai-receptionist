import React from 'react'
import { useCSVData } from '../hooks/useCSVData'

const CSVTest = () => {
  const { data: orders, loading, error } = useCSVData('orders')
  const { data: restaurants } = useCSVData('restaurants')
  const { data: customers } = useCSVData('customers')

  if (loading) {
    return <div>Loading CSV data...</div>
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">CSV Data Test</h2>
      
      <div className="mb-4">
        <h3 className="font-semibold">Orders ({orders?.length || 0})</h3>
        <pre className="text-xs bg-gray-100 p-2 rounded">
          {JSON.stringify(orders?.slice(0, 2), null, 2)}
        </pre>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold">Restaurants ({restaurants?.length || 0})</h3>
        <pre className="text-xs bg-gray-100 p-2 rounded">
          {JSON.stringify(restaurants?.slice(0, 2), null, 2)}
        </pre>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold">Customers ({customers?.length || 0})</h3>
        <pre className="text-xs bg-gray-100 p-2 rounded">
          {JSON.stringify(customers?.slice(0, 2), null, 2)}
        </pre>
      </div>
    </div>
  )
}

export default CSVTest
