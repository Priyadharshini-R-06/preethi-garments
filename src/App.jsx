// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Public Pages
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';

// Admin Pages
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/components/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ProductManager from './admin/pages/ProductManager';
import OrderManager from './admin/pages/OrderManager';     // New
import CustomerManager from './admin/pages/CustomerManager'; // New
import Finance from './admin/pages/Finance';                 // New
import CMS from './admin/pages/CMS';                         // New
import Settings from './admin/pages/Settings';               // New

import './App.css';

// Protected Admin Route
const ProtectedAdminRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

// Public Layout Wrapper
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* --- ADMIN ROUTES --- */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route path="/admin" element={
              <ProtectedAdminRoute>
                <AdminLayout />
              </ProtectedAdminRoute>
            }>
              <Route index element={<Navigate to="dashboard" />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="products" element={<ProductManager />} />
              <Route path="orders" element={<OrderManager />} />       {/* New */}
              <Route path="customers" element={<CustomerManager />} /> {/* New */}
              <Route path="finance" element={<Finance />} />           {/* New */}
              <Route path="cms" element={<CMS />} />                   {/* New */}
              <Route path="settings" element={<Settings />} />         {/* New */}
            </Route>

            {/* --- PUBLIC ROUTES --- */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/shop" element={<PublicLayout><Shop /></PublicLayout>} />
            <Route path="/men" element={<PublicLayout><Shop category="Men" /></PublicLayout>} />
            <Route path="/women" element={<PublicLayout><Shop category="Women" /></PublicLayout>} />
            <Route path="/kids" element={<PublicLayout><Shop category="Kids" /></PublicLayout>} />
            <Route path="/cart" element={<PublicLayout><Cart /></PublicLayout>} />
            <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
            <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />
            
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App; 