// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo" style={{ fontSize: '3rem', fontWeight: 'bold', color: 'orangered' }}>
              PG
              <span style={{ color: 'white', fontSize: '1rem', display: 'block' }}>PREETHI GARMENTS</span>
            </div>
          </div>
          <div className="footer-col">
            <h4 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Information</h4>
            <ul>
              <li style={{ marginBottom: '10px', color: '#aaa', fontSize: '0.9rem' }}>Our story</li>
              <li style={{ marginBottom: '10px', color: '#aaa', fontSize: '0.9rem' }}>Contact</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Discover</h4>
            <ul>
              <li style={{ marginBottom: '10px', color: '#aaa', fontSize: '0.9rem' }}>Women</li>
              <li style={{ marginBottom: '10px', color: '#aaa', fontSize: '0.9rem' }}>Wishlist</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Locate Us</h4>
            <h4>PREETHI GARMENTS</h4>
            <p style={{ color: '#aaa', fontSize: '0.9rem', lineHeight: 1.6 }}>
              60, Maruthu nagar<br />Rajapalayam - 626117
            </p>
            <p style={{ marginTop: '10px', color: '#aaa', fontSize: '0.9rem' }}>
              Cell : 9600348845, 9600399469
            </p>
          </div>
        </div>
        <div className="copyright">
          &copy; 2025 PREETHI GARMENTS. Powered by SYNNOWIQ TECHNOLOGIES
        </div>
      </div>
    </footer>
  );
};

export default Footer;