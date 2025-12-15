import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // Import Auth

const Navbar = () => {
  const location = useLocation();
  const { cartCount } = useCart();
  const { user, logout } = useAuth(); // Use Auth
  
  const isActive = (path) => location.pathname === path ? 'nav-active' : '';

  return (
    <div className="container">
      <header style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        padding: '20px 0', borderBottom: '1px solid #eee', position: 'sticky', top: 0, 
        backgroundColor: 'rgba(255,255,255,0.95)', zIndex: 100 
      }}>
        <Link to="/" className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          PREETHI GARMENTS
        </Link>
        
        <ul className="nav-links" style={{ display: 'flex', gap: '20px' }}>
          <li><Link to="/" className={isActive('/')}>Home</Link></li>
          <li><Link to="/shop" className={isActive('/shop')}>Shop</Link></li>
          <li><Link to="/men" className={isActive('/men')}>Men</Link></li>
          <li><Link to="/women" className={isActive('/women')}>Women</Link></li>
          <li><Link to="/kids" className={isActive('/kids')}>Kids</Link></li>
        </ul>

        <div className="nav-icons" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <i className="fas fa-search" style={{ cursor: 'pointer' }}></i>
          
          <Link to="/cart" style={{ position: 'relative' }}>
            <i className="fas fa-shopping-cart"></i>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: '-10px', right: '-10px',
                background: 'orangered', color: 'white', borderRadius: '50%',
                padding: '2px 6px', fontSize: '0.7rem'
              }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* Login/Logout Logic */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{user.name}</span>
              <i 
                className="fas fa-sign-out-alt" 
                title="Logout" 
                onClick={logout} 
                style={{ cursor: 'pointer', color: 'red' }}
              ></i>
            </div>
          ) : (
            <Link to="/login">
              <button className="btn" style={{ padding: '5px 15px', fontSize: '0.8rem' }}>Login</button>
            </Link>
          )}

        </div>
      </header>
    </div>
  );
};

export default Navbar;