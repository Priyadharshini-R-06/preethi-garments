// src/admin/components/AdminLayout.jsx
import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: 'fa-chart-line' },
    { name: 'Products', path: '/admin/products', icon: 'fa-box' },
    { name: 'Orders', path: '/admin/orders', icon: 'fa-shopping-cart' },
    { name: 'Customers', path: '/admin/customers', icon: 'fa-users' },
    { name: 'Finance', path: '/admin/finance', icon: 'fa-wallet' },
    { name: 'CMS', path: '/admin/cms', icon: 'fa-file-alt' },
    { name: 'Settings', path: '/admin/settings', icon: 'fa-cog' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f4f6f8' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', background: '#1a1a1a', color: '#fff', position: 'fixed', height: '100vh', padding: '20px', overflowY: 'auto' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '40px', color: 'orangered' }}>PG ADMIN</div>
        
        <ul style={{ listStyle: 'none' }}>
          {menuItems.map((item) => (
            <li key={item.name} style={{ marginBottom: '10px' }}>
              <Link 
                to={item.path} 
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', 
                  color: location.pathname === item.path ? '#fff' : '#aaa', 
                  background: location.pathname === item.path ? '#333' : 'transparent',
                  borderRadius: '6px', textDecoration: 'none'
                }}
              >
                <i className={`fas ${item.icon}`} style={{ width: '20px' }}></i>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 'auto', borderTop: '1px solid #333', paddingTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <div style={{ width: '30px', height: '30px', background: 'orangered', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>A</div>
            <div style={{ fontSize: '0.9rem' }}>{user?.name}</div>
          </div>
          <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: '#aaa', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft: '250px', flex: 1, padding: '30px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;