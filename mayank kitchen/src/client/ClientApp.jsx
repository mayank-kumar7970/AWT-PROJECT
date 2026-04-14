import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { FoodContext } from '../context/FoodContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import './styles/ClientApp.css';

const ClientApp = () => {
  const { cart } = useContext(FoodContext);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="client-app">
      <Navbar cartCount={cartCount} />
      <main className="client-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu/:restaurantId" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
};

export default ClientApp;
