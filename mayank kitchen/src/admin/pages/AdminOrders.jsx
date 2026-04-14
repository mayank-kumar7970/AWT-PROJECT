import React, { useContext } from 'react';
import { FoodContext } from '../../context/FoodContext';
import { FiCheckCircle, FiClock, FiX } from 'react-icons/fi';
import '../styles/AdminOrders.css';

const AdminOrders = () => {
  const { orders, setOrders } = useContext(FoodContext);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="admin-orders-page">
      <h1>Orders Management</h1>

      <div className="orders-container">
        {orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders yet</p>
          </div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.items.length}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${order.status}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="status-btn preparing"
                        onClick={() => updateOrderStatus(order.id, 'preparing')}
                      >
                        Preparing
                      </button>
                      <button 
                        className="status-btn completed"
                        onClick={() => updateOrderStatus(order.id, 'completed')}
                      >
                        Complete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
