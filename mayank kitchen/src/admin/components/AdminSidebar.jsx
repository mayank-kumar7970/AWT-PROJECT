import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FoodContext } from '../../context/FoodContext';
import { FiLogOut } from 'react-icons/fi';
import '../styles/AdminSidebar.css';

const AdminSidebar = ({ isOpen, toggleSidebar }) => {
  const { logoutAdmin, currentAdmin } = useContext(FoodContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h3>🍕 Mayank Kitchen Admin</h3>
        <button className="close-btn" onClick={toggleSidebar}>✕</button>
      </div>

      <div className="admin-info">
        <p>👨‍💼 {currentAdmin?.name}</p>
      </div>

      <nav className="sidebar-menu">
        <Link to="/admin/dashboard" className="menu-item">
          📊 Dashboard
        </Link>
        <Link to="/admin/orders" className="menu-item">
          📦 Orders
        </Link>
        <Link to="/admin/menu" className="menu-item">
          🍽️ Menu Management
        </Link>
        <Link to="/admin/restaurants" className="menu-item">
          🏪 Restaurants
        </Link>
        <Link to="/admin/analytics" className="menu-item">
          📈 Analytics
        </Link>
        <Link to="/admin/settings" className="menu-item">
          ⚙️ Settings
        </Link>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
