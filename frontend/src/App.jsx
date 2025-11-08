import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'

// Customer Dashboard Pages
import CustomerOrders from './pages/customer/Orders'
import CustomerAnalytics from './pages/customer/Analytics'
import CustomerProfile from './pages/customer/Profile'
import RestaurantMenu from './pages/customer/RestaurantMenu'
import Explore from './pages/customer/Explore'
import FavoriteRestaurants from './pages/customer/FavoriteRestaurants'
import ContactAgent from './pages/customer/ContactAgent'

// Restaurant Owner Dashboard Pages
import OwnerMenu from './pages/owner/Menu'
import Inventory from './pages/owner/Inventory'
import OwnerAnalytics from './pages/owner/Analytics'
import Combos from './pages/owner/Combos'
import AgentSettings from './pages/owner/AgentSettings'
import Customers from './pages/owner/Customers'
import AgentManage from './pages/owner/agent/Manage'
import AgentPrompt from './pages/owner/agent/Prompt'
import AgentVoice from './pages/owner/agent/Voice'
import AgentInfo from './pages/owner/agent/Info'
import AgentCalls from './pages/owner/agent/Calls'
import AgentCreate from './pages/owner/agent/Create'
import AgentAnalytics from './pages/owner/agent/Analytics'

// Admin Dashboard Pages
import AdminRestaurants from './pages/admin/Restaurants'
import AdminCustomers from './pages/admin/Customers'
import Feedbacks from './pages/admin/Feedbacks'

// Landing Page
import Landing from './pages/Landing'
import Login from './pages/Login'
import { AuthProvider, useAuth } from './context/AuthContext'

function App() {
  // Simulate user role - in production, this would come from authentication
  const [userRole, setUserRole] = useState('customer') // 'customer', 'owner', or 'admin'
  const theme = 'dark'

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('theme-light')
    root.classList.add('theme-dark')
  }, [])

  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard/*" element={<ProtectedDashboard theme={theme} />} />
        
        {/* Redirect old routes to dashboard */}
        <Route path="/customer/*" element={<Navigate to="/dashboard/customer" replace />} />
        <Route path="/owner/*" element={<Navigate to="/dashboard/owner" replace />} />
        <Route path="/admin/*" element={<Navigate to="/dashboard/admin" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App

// Internal: gated dashboard wrapper
function ProtectedDashboard({ theme }) {
  const { role } = useAuth()
  if (!role) return <Navigate to="/login" replace />

  // Map role -> default subpath
  const defaultPath = role === 'customer' ? '/dashboard/customer/orders'
    : role === 'owner' ? '/dashboard/owner/menu'
    : role === 'admin' ? '/dashboard/admin/restaurants'
    : '/login'

  return (
    <Layout userRole={role} setUserRole={() => {}} theme={theme}>
      <Routes>
        {/* Customer Routes (guarded) */}
        <Route path="/customer/orders" element={role==='customer'?<CustomerOrders />:<Navigate to={defaultPath} replace />} />
        <Route path="/customer/analytics" element={role==='customer'?<CustomerAnalytics />:<Navigate to={defaultPath} replace />} />
        <Route path="/customer/profile" element={role==='customer'?<CustomerProfile />:<Navigate to={defaultPath} replace />} />
        <Route path="/customer/menu/:restaurantId" element={role==='customer'?<RestaurantMenu />:<Navigate to={defaultPath} replace />} />
        <Route path="/customer/explore" element={role==='customer'?<Explore />:<Navigate to={defaultPath} replace />} />
        <Route path="/customer/favorites" element={role==='customer'?<FavoriteRestaurants />:<Navigate to={defaultPath} replace />} />
        <Route path="/customer/contact" element={role==='customer'?<ContactAgent />:<Navigate to={defaultPath} replace />} />

        {/* Owner Routes (guarded) */}
        <Route path="/owner/menu" element={role==='owner'?<OwnerMenu />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/inventory" element={role==='owner'?<Inventory />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/analytics" element={role==='owner'?<OwnerAnalytics />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/combos" element={role==='owner'?<Combos />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent-settings" element={role==='owner'?<AgentSettings />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/manage" element={role==='owner'?<AgentManage />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/prompt" element={role==='owner'?<AgentPrompt />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/voice" element={role==='owner'?<AgentVoice />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/info" element={role==='owner'?<AgentInfo />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/calls" element={role==='owner'?<AgentCalls />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/create" element={role==='owner'?<AgentCreate />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/agent/analytics" element={role==='owner'?<AgentAnalytics />:<Navigate to={defaultPath} replace />} />
        <Route path="/owner/customers" element={role==='owner'?<Customers />:<Navigate to={defaultPath} replace />} />

        {/* Admin Routes (guarded) */}
        <Route path="/admin/restaurants" element={role==='admin'?<AdminRestaurants />:<Navigate to={defaultPath} replace />} />
        <Route path="/admin/customers" element={role==='admin'?<AdminCustomers />:<Navigate to={defaultPath} replace />} />
        <Route path="/admin/feedbacks" element={role==='admin'?<Feedbacks />:<Navigate to={defaultPath} replace />} />

        {/* Default */}
        <Route path="/" element={<Navigate to={defaultPath} replace />} />
      </Routes>
    </Layout>
  )
}

