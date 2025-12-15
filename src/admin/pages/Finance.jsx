// src/admin/pages/Finance.jsx
import React from 'react';

const Finance = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Finance & Payments</h2>
      
      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <p style={{ color: '#888' }}>Total Revenue</p>
          <h2>₹12,45,000</h2>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <p style={{ color: '#888' }}>Net Profit</p>
          <h2>₹4,20,000</h2>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <p style={{ color: '#888' }}>Pending Refunds</p>
          <h2 style={{ color: 'red' }}>₹12,000</h2>
        </div>
      </div>

      {/* Transaction Log */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
        <h3>Recent Transactions</h3>
        <table style={{ width: '100%', marginTop: '15px', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f9f9f9' }}>
              <th style={{ padding: '10px' }}>Date</th>
              <th style={{ padding: '10px' }}>Order ID</th>
              <th style={{ padding: '10px' }}>Payment Method</th>
              <th style={{ padding: '10px' }}>Amount</th>
              <th style={{ padding: '10px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px' }}>2025-10-10</td>
              <td style={{ padding: '10px' }}>#ORD-009</td>
              <td style={{ padding: '10px' }}>UPI (GPay)</td>
              <td style={{ padding: '10px' }}>₹1,299</td>
              <td style={{ padding: '10px', color: 'green' }}>Success</td>
            </tr>
            <tr>
              <td style={{ padding: '10px' }}>2025-10-09</td>
              <td style={{ padding: '10px' }}>#ORD-008</td>
              <td style={{ padding: '10px' }}>Credit Card</td>
              <td style={{ padding: '10px' }}>₹4,500</td>
              <td style={{ padding: '10px', color: 'green' }}>Success</td>
            </tr>
            <tr>
              <td style={{ padding: '10px' }}>2025-10-08</td>
              <td style={{ padding: '10px' }}>#ORD-007</td>
              <td style={{ padding: '10px' }}>Net Banking</td>
              <td style={{ padding: '10px' }}>₹899</td>
              <td style={{ padding: '10px', color: 'red' }}>Failed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finance;