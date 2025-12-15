import React, { useState } from 'react';

const Settings = () => {
  const [loading, setLoading] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        alert("Settings Saved Successfully!");
    }, 1000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Store Settings</h2>
      
      <div style={{ background: 'white', padding: '30px', borderRadius: '8px', maxWidth: '600px' }}>
        <form onSubmit={handleSave}>
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Store Name</label>
                <input type="text" defaultValue="Preethi Garments" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius:'4px' }} />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Support Email</label>
                <input type="email" defaultValue="support@preethigarments.com" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius:'4px' }} />
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Currency</label>
                <select style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius:'4px' }}>
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Tax Rate (%)</label>
                <input type="number" defaultValue="18" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius:'4px' }} />
            </div>

            <button 
                type="submit"
                className="btn" 
                disabled={loading}
                style={{ background: loading ? '#ccc' : 'orangered', color: 'white', border:'none', cursor: loading ? 'not-allowed' : 'pointer' }}
            >
                {loading ? 'Saving...' : 'Save Changes'}
            </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;