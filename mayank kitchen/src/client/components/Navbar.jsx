import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FoodContext } from '../../context/FoodContext';
import { FiHome, FiMenu, FiShoppingCart, FiUser, FiLogOut } from 'react-icons/fi';
import '../styles/Navbar.css';

const Navbar = ({ cartCount }) => {
  const { currentUser, logoutUser } = useContext(FoodContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="client-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🍕 Mayank Kitchen
        </Link>
        <div className="nav-menu">
          <Link to="/" className="nav-item">
            <FiHome /> Home
          </Link>
          <Link to="/menu/1" className="nav-item">
            <FiMenu /> Menu
          </Link>
          <Link to="/cart" className="nav-item">
            <FiShoppingCart /> Cart ({cartCount})
          </Link>
          <Link to="/orders" className="nav-item">
            Orders
          </Link>
          <Link to="/profile" className="nav-item">
            <FiUser /> {currentUser?.name?.split(' ')[0]}
          </Link>
          <button 
            className="nav-item logout-item"
            onClick={handleLogout}
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
