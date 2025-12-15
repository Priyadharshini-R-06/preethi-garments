import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const success = register(name, email, password);
    if (success) {
      navigate('/'); // Redirect to Home after successful registration
    } else {
      setError('Failed to create account');
    }
  };

  return (
    <div className="container">
      <div className="login-container">
        <h2>Create Account</h2>
        {error && <div className="error-msg">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sanjeev"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
            />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', background: '#333', color: 'white' }}>
            Register
          </button>
        </form>

        <p style={{ marginTop: '15px', fontSize: '0.9rem', color: '#666' }}>
          Already have an account? <Link to="/login" style={{ color: 'orangered', fontWeight: 'bold' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;