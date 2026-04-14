import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminNavbar from './components/AdminNavbar';
import AdminSidebar from './components/AdminSidebar';
import Dashboard from './pages/Dashboard';
import AdminOrders from './pages/AdminOrders';
import MenuManagement from './pages/MenuManagement';
import RestaurantManagement from './pages/RestaurantManagement';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import './styles/AdminApp.css';

const AdminApp = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="admin-app">
      <AdminNavbar toggleSidebar={toggleSidebar} />
      <div className="admin-container">
        <AdminSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        <main className="admin-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/menu" element={<MenuManagement />} />
            <Route path="/restaurants" element={<RestaurantManagement />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminApp;
