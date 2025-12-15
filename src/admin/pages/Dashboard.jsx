import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

const Dashboard = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '30px' }}>Dashboard Overview</h2>
      
      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {[
          { title: 'Total Revenue', value: '₹12,45,000', color: '#e3f2fd', text: '#1565c0', icon: 'fa-rupee-sign' },
          { title: 'Total Orders', value: '1,240', color: '#e8f5e9', text: '#2e7d32', icon: 'fa-shopping-bag' },
          { title: 'Active Customers', value: '840', color: '#fff3e0', text: '#ef6c00', icon: 'fa-user-check' },
          { title: 'Pending Shipments', value: '12', color: '#ffebee', text: '#c62828', icon: 'fa-truck' },
        ].map((stat, index) => (
          <div key={index} style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>{stat.title}</p>
              <h3 style={{ fontSize: '1.5rem' }}>{stat.value}</h3>
            </div>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: stat.color, color: stat.text, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Recent Orders */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3>Recent Orders</h3>
            {/* LINK TO ORDERS PAGE */}
            <Link to="/admin/orders" style={{ border: 'none', background: 'transparent', color: 'orangered', cursor: 'pointer', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}>
                View All
            </Link>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ borderBottom: '1px solid #eee' }}>
              <tr>
                <th style={{ padding: '10px 0', fontSize: '0.9rem', color: '#666' }}>Order ID</th>
                <th style={{ padding: '10px 0', fontSize: '0.9rem', color: '#666' }}>Customer</th>
                <th style={{ padding: '10px 0', fontSize: '0.9rem', color: '#666' }}>Status</th>
                <th style={{ padding: '10px 0', fontSize: '0.9rem', color: '#666' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: '#ORD-001', name: 'Ravi Kumar', status: 'Delivered', color: 'green', amount: '₹1,299' },
                { id: '#ORD-002', name: 'Priya Sharma', status: 'Pending', color: 'orange', amount: '₹899' },
                { id: '#ORD-003', name: 'Amit Singh', status: 'Shipped', color: 'blue', amount: '₹2,499' },
                { id: '#ORD-004', name: 'Sneha Gupta', status: 'Cancelled', color: 'red', amount: '₹499' },
              ].map((order, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f9f9f9' }}>
                  <td style={{ padding: '15px 0' }}>{order.id}</td>
                  <td>{order.name}</td>
                  <td><span style={{ color: order.color, fontWeight: 'bold', fontSize: '0.8rem', background: `${order.color}10`, padding: '2px 8px', borderRadius: '4px' }}>{order.status}</span></td>
                  <td>{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Traffic Source */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <h3>Top Products</h3>
          <ul style={{ marginTop: '20px', listStyle: 'none' }}>
            {[
              { name: 'Casual Maroon Shirt', sales: '120 sales' },
              { name: 'Beige Utility Vest', sales: '98 sales' },
              { name: 'Slim Fit Jeans', sales: '85 sales' },
              { name: 'Kids Cotton Tee', sales: '74 sales' },
            ].map((prod, i) => (
              <li key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', borderBottom: '1px solid #f9f9f9', paddingBottom: '10px' }}>
                <span>{prod.name}</span>
                <span style={{ color: '#888', fontSize: '0.9rem' }}>{prod.sales}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;