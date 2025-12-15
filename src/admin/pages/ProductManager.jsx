import React, { useState } from 'react';
import { products as initialProducts } from '../../data/products';

const ProductManager = () => {
  const [products, setProducts] = useState(initialProducts);
  const [showModal, setShowModal] = useState(false);
  
  // Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Men',
    price: '',
    image: null // Changed to store the file object
  });
  
  // State to show the image preview immediately
  const [imagePreview, setImagePreview] = useState('https://placehold.co/300x400/eee/999?text=No+Image');

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // Handle File Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setNewProduct({ ...newProduct, image: previewUrl }); // Store the local URL
      setImagePreview(previewUrl);
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    
    const productToAdd = {
      id: products.length + 100,
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      // Use the preview URL or a placeholder if nothing uploaded
      image: newProduct.image || 'https://placehold.co/300x400/eee/999?text=No+Image', 
      stock: 50
    };
    
    setProducts([productToAdd, ...products]); // Add to top of list
    
    // Reset and Close
    setShowModal(false);
    setNewProduct({ name: '', category: 'Men', price: '', image: null });
    setImagePreview('https://placehold.co/300x400/eee/999?text=No+Image');
    alert('Product Added Successfully!');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2>Product Management</h2>
        <button 
          className="btn" 
          onClick={() => setShowModal(true)}
          style={{ background: '#1a1a1a', color: 'white' }}
        >
          + Add New Product
        </button>
      </div>

      {/* --- ADD PRODUCT MODAL --- */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '8px', width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '20px' }}>Add New Product</h3>
            
            <form onSubmit={handleAddSubmit}>
              {/* Image Upload Section */}
              <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '10px' }} 
                />
                <div style={{ position: 'relative' }}>
                    <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{ fontSize: '0.9rem' }}
                    />
                </div>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '5px' }}>Product Name</label>
                <input 
                  type="text" required 
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '5px' }}>Price (₹)</label>
                    <input 
                    type="number" required 
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '5px' }}>Category</label>
                    <select 
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                    style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                    >
                    <option>Men</option>
                    <option>Women</option>
                    <option>Kids</option>
                    </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn" style={{ flex: 1, background: 'green', color: 'white', border: 'none' }}>Save Product</button>
                <button type="button" onClick={() => setShowModal(false)} className="btn" style={{ flex: 1, background: '#ccc', border: 'none' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- PRODUCT LIST TABLE --- */}
      <div style={{ background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: '#f8f9fa', borderBottom: '1px solid #eee' }}>
            <tr>
              <th style={{ padding: '15px', fontSize: '0.9rem' }}>Image</th>
              <th style={{ padding: '15px', fontSize: '0.9rem' }}>Product Name</th>
              <th style={{ padding: '15px', fontSize: '0.9rem' }}>Category</th>
              <th style={{ padding: '15px', fontSize: '0.9rem' }}>Price</th>
              <th style={{ padding: '15px', fontSize: '0.9rem' }}>Stock</th>
              <th style={{ padding: '15px', fontSize: '0.9rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px 15px' }}>
                  <img src={product.image} alt="" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #eee' }} />
                </td>
                <td style={{ padding: '10px 15px', fontWeight: 'bold' }}>{product.name}</td>
                <td style={{ padding: '10px 15px' }}>{product.category}</td>
                <td style={{ padding: '10px 15px' }}>₹{product.price}</td>
                <td style={{ padding: '10px 15px' }}>
                  <span style={{ color: 'green' }}>In Stock ({product.stock || 45})</span>
                </td>
                <td style={{ padding: '10px 15px' }}>
                  <button onClick={() => handleDelete(product.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#c62828' }}>
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManager;