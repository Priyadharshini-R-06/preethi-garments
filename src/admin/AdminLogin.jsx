import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    
    if (result.success && result.role === 'admin') {
      navigate('/admin/dashboard');
    } else {
      setError('Access Denied: Invalid Admin Credentials');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f4f6f8' }}>
      <div className="login-container" style={{ background: 'white', padding: '40px', borderRadius: '8px', border: '1px solid #ddd', width: '400px' }}>
        <h2 style={{ color: '#1a1a1a' }}>Admin Portal</h2>
        <p style={{ marginBottom: '20px', fontSize: '0.9rem', color: '#666' }}>Restricted Access Area</p>
        
        {error && <div className="error-msg" style={{ background: '#ffebee', padding: '10px', borderRadius: '4px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Admin Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="admin@synnoviq.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="admin123" />
          </div>
          <button type="submit" className="btn" style={{ width: '100%', background: '#1a1a1a', color: 'white' }}>Login to Dashboard</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
