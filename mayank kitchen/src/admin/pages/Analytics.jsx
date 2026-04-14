import React, { useContext } from 'react';
import { FoodContext } from '../../context/FoodContext';
import '../styles/Analytics.css';

const Analytics = () => {
  const { orders, restaurants, menuItems, users } = useContext(FoodContext);

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const averageOrder = orders.length > 0 ? totalRevenue / orders.length : 0;
  const mostOrdered = menuItems.slice(0, 3);

  return (
    <div className="analytics-page">
      <h1>Analytics & Reports</h1>

      <div className="analytics-grid">
        <div className="metric-card">
          <h3>Total Revenue</h3>
          <p className="metric-value">${totalRevenue.toFixed(2)}</p>
        </div>

        <div className="metric-card">
          <h3>Average Order Value</h3>
          <p className="metric-value">${averageOrder.toFixed(2)}</p>
        </div>

        <div className="metric-card">
          <h3>Total Customers</h3>
          <p className="metric-value">{users.length}</p>
        </div>

        <div className="metric-card">
          <h3>Active Restaurants</h3>
          <p className="metric-value">{restaurants.length}</p>
        </div>
      </div>

      <div className="analytics-sections">
        <div className="section">
          <h2>Top Menu Items</h2>
          <div className="items-list">
            {mostOrdered.map((item, index) => (
              <div key={item.id} className="item">
                <span className="rank">#{index + 1}</span>
                <span className="name">{item.name}</span>
                <span className="price">${item.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h2>Order Status Summary</h2>
          <div className="status-summary">
            <div className="status-item">
              <span>Pending:</span>
              <strong>{orders.filter(o => o.status === 'pending').length}</strong>
            </div>
            <div className="status-item">
              <span>Preparing:</span>
              <strong>{orders.filter(o => o.status === 'preparing').length}</strong>
            </div>
            <div className="status-item">
              <span>Completed:</span>
              <strong>{orders.filter(o => o.status === 'completed').length}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
