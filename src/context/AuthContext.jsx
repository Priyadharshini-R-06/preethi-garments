// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Check if user is already logged in (from localStorage) when the app loads
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // --- LOGIN FUNCTION ---
  const login = (email, password) => {
    
    // 1. ADMIN CHECK (Hardcoded Credential Check)
    // You must type exactly these credentials to access the Admin Panel
    if (email === 'admin@synnoviq.com' && password === 'admin123') {
      const adminUser = { 
        name: 'Sanjeev (Admin)', 
        email, 
        role: 'admin' // This role grants access to the /admin routes
      };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return { success: true, role: 'admin' };
    }

    // 2. REGULAR USER CHECK (Simulation)
    // Any other email/password combination counts as a customer login for now
    if (email && password) {
      // Create a dummy customer name from the email
      const name = email.split('@')[0]; 
      const regularUser = { 
        name: name.charAt(0).toUpperCase() + name.slice(1), 
        email, 
        role: 'customer' 
      };
      setUser(regularUser);
      localStorage.setItem('user', JSON.stringify(regularUser));
      return { success: true, role: 'customer' };
    }

    // Login Failed
    return { success: false };
  };

  // --- REGISTER FUNCTION ---
  const register = (name, email, password) => {
    if (name && email && password) {
      const newUser = { name, email, role: 'customer' };
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  // --- LOGOUT FUNCTION ---
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};