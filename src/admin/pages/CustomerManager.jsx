// src/admin/pages/CustomerManager.jsx
import React, { useState } from 'react';

const CustomerManager = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Ravi Kumar', email: 'ravi@example.com', orders: 5, spent: 12000, status: 'Active' },
    { id: 2, name: 'Priya Sharma', email: 'priya@example.com', orders: 2, spent: 3400, status: 'Active' },
    { id: 3, name: 'Bad User', email: 'spam@example.com', orders: 0, spent: 0, status: 'Blocked' },
  ]);

  const toggleStatus = (id) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' } : c));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Customer Management</h2>
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '15px' }}>Name</th>
              <th style={{ padding: '15px' }}>Email</th>
              <th style={{ padding: '15px' }}>Orders</th>
              <th style={{ padding: '15px' }}>Total Spent</th>
              <th style={{ padding: '15px' }}>Status</th>
              <th style={{ padding: '15px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{customer.name}</td>
                <td style={{ padding: '15px' }}>{customer.email}</td>
                <td style={{ padding: '15px' }}>{customer.orders}</td>
                <td style={{ padding: '15px' }}>₹{customer.spent}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ 
                    background: customer.status === 'Active' ? '#e8f5e9' : '#ffebee', 
                    color: customer.status === 'Active' ? 'green' : 'red',
                    padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem'
                  }}>
                    {customer.status}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <button 
                    onClick={() => toggleStatus(customer.id)}
                    style={{ 
                      padding: '5px 10px', cursor: 'pointer', border: 'none', color: 'white',
                      background: customer.status === 'Active' ? '#c62828' : '#2e7d32', borderRadius: '4px'
                    }}
                  >
                    {customer.status === 'Active' ? 'Block' : 'Unblock'}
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

export default CustomerManager;