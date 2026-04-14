import React, { useState } from 'react';
import { FiMenu, FiLogOut } from 'react-icons/fi';
import '../styles/AdminNavbar.css';

const AdminNavbar = ({ toggleSidebar }) => {
  return (
    <nav className="admin-navbar">
      <div className="navbar-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <FiMenu size={24} />
        </button>
        <h2>Admin Dashboard</h2>
      </div>
      <div className="navbar-right">
        <div className="admin-profile">
          <span>👨‍💼 Admin</span>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
