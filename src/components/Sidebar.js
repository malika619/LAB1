
import React from 'react';
import '../styles/Sidebar.css';

const Sidebar = ({ onNavigate }) => {
  return (
    <div className="sidebar">
      <h2>📊 Inventory System</h2>
      <ul>
        <li onClick={() => onNavigate('dashboard')}>📈 Dashboard</li>
        <li onClick={() => onNavigate('sales')}>💰 Sales</li>
        <li onClick={() => onNavigate('inventory')}>📦 Inventory</li>
        <li onClick={() => onNavigate('customers')}>👥 Customers</li>
        <li onClick={() => onNavigate('reports')}>📑 Reports</li>
      </ul>
    </div>
  );
};

export default Sidebar;
