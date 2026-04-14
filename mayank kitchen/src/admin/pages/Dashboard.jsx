import React, { useContext } from 'react';
import { FoodContext } from '../../context/FoodContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { orders, restaurants, menuItems, users } = useContext(FoodContext);

  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <p className="stat-number">{totalOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-number">{completedOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-number">{pendingOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Revenue</h3>
            <p className="stat-number">${totalRevenue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section">
          <h2>Quick Stats</h2>
          <ul className="stats-list">
            <li>
              <span>Total Restaurants:</span>
              <strong>{restaurants.length}</strong>
            </li>
            <li>
              <span>Menu Items:</span>
              <strong>{menuItems.length}</strong>
            </li>
            <li>
              <span>Total Users:</span>
              <strong>{users.length}</strong>
            </li>
            <li>
              <span>Avg Order Value:</span>
              <strong>${(totalRevenue / Math.max(totalOrders, 1)).toFixed(2)}</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
