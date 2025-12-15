// src/admin/pages/OrderManager.jsx
import React, { useState } from 'react';

const OrderManager = () => {
  const [orders, setOrders] = useState([
    { id: '#ORD-001', customer: 'Ravi Kumar', date: '2025-10-01', total: 1299, status: 'Pending' },
    { id: '#ORD-002', customer: 'Priya Sharma', date: '2025-10-02', total: 899, status: 'Shipped' },
    { id: '#ORD-003', customer: 'Amit Singh', date: '2025-10-03', total: 2499, status: 'Delivered' },
  ]);

  const updateStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'orange';
      case 'Shipped': return 'blue';
      case 'Delivered': return 'green';
      default: return 'gray';
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Order Management</h2>
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '15px' }}>Order ID</th>
              <th style={{ padding: '15px' }}>Customer</th>
              <th style={{ padding: '15px' }}>Date</th>
              <th style={{ padding: '15px' }}>Total</th>
              <th style={{ padding: '15px' }}>Status</th>
              <th style={{ padding: '15px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px' }}>{order.id}</td>
                <td style={{ padding: '15px' }}>{order.customer}</td>
                <td style={{ padding: '15px' }}>{order.date}</td>
                <td style={{ padding: '15px' }}>₹{order.total}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ color: getStatusColor(order.status), fontWeight: 'bold' }}>{order.status}</span>
                </td>
                <td style={{ padding: '15px' }}>
                  <select 
                    value={order.status} 
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManager;