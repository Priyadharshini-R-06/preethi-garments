import React, { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const Shop = ({ category }) => {
  const [priceRange, setPriceRange] = useState(5000);
  const { addToCart } = useCart(); // Hook to add items

  // Filter products
  const filteredProducts = products.filter(p => {
    const categoryMatch = category ? p.category === category : true;
    const priceMatch = p.price <= priceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>{category ? `${category}'s Collection` : 'Shop All'}</h1>
          <div className="breadcrumb">Home / {category || 'Shop'}</div>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="filters">
            <div className="filter-section">
              <h4>Categories</h4>
              <ul className="filter-list">
                <li><span>T-Shirts</span></li>
                <li><span>Shirts</span></li>
                <li><span>Jeans</span></li>
                <li><span>Jackets</span></li>
              </ul>
            </div>

            <div className="filter-section">
              <h4>Filter by Price</h4>
              <input 
                type="range" min="0" max="5000" 
                value={priceRange} onChange={(e) => setPriceRange(e.target.value)}
                style={{ width: '100%' }} 
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                <span>₹0</span><span>₹{priceRange}</span>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <main className="shop-content">
            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <div className="product-card" key={product.id}>
                    <div className="product-img">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <div className="price">₹{product.price}.00</div>
                      <button 
                        className="btn" 
                        style={{ width: '100%', marginTop: '10px' }}
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p>No products found.</p>
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Shop;