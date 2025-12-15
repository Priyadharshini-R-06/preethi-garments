import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // Import Auth
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { user } = useAuth(); // Get user status
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (user) {
      // Logic to go to Payment Gateway / Order Placement
      alert('Proceeding to Payment Gateway...');
    } else {
      // Redirect to Login, but remember we came from Cart
      navigate('/login', { state: { from: { pathname: '/cart' } } });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <h2>Your Cart is Empty</h2>
        <p style={{ margin: '20px 0', color: '#666' }}>Looks like you haven't added anything yet.</p>
        <Link to="/shop">
          <button className="btn">Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header" style={{ marginBottom: '50px' }}>
        <h1>Shopping Cart</h1>
        <div className="breadcrumb">Home / Cart</div>
      </div>

      <table className="cart-table">
        {/* ... (Table content remains exactly the same as previous code) ... */}
         <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="cart-product">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4 style={{ fontSize: '1rem' }}>{item.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#888' }}>Size: {item.sizes ? item.sizes[0] : 'M'}</p>
                  </div>
                </div>
              </td>
              <td>₹{item.price}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span style={{ padding: '0 10px' }}>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
              </td>
              <td>₹{item.price * item.quantity}</td>
              <td>
                <i className="fas fa-trash remove-btn" onClick={() => removeFromCart(item.id)}></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <h3 style={{ marginBottom: '20px', textTransform: 'uppercase' }}>Cart Totals</h3>
        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{cartTotal}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total</span>
          <span style={{ color: 'orangered' }}>₹{cartTotal}</span>
        </div>
        
        {/* CHANGED CHECKOUT BUTTON */}
        <button 
          className="btn" 
          style={{ width: '100%', background: '#333', color: 'white', marginTop: '20px' }}
          onClick={handleCheckout}
        >
          {user ? 'Proceed to Checkout' : 'Login to Checkout'}
        </button>
        
      </div>
    </div>
  );
};

export default Cart;