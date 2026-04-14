import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FoodProvider, FoodContext } from './context/FoodContext';
import ClientApp from './client/ClientApp';
import AdminApp from './admin/AdminApp';
import Login from './client/pages/Login';
import AdminLogin from './admin/pages/AdminLogin';
import './App.css';

// Protected Route Component for Users
const ProtectedUserRoute = ({ element }) => {
  const { currentUser } = useContext(FoodContext);
  return currentUser ? element : <Navigate to="/login" />;
};

// Protected Route Component for Admins
const ProtectedAdminRoute = ({ element }) => {
  const { currentAdmin } = useContext(FoodContext);
  return currentAdmin ? element : <Navigate to="/admin/login" />;
};

// Redirect to appropriate dashboard if already logged in
const UserLoginRoute = () => {
  const { currentUser } = useContext(FoodContext);
  return currentUser ? <Navigate to="/" /> : <Login />;
};

const AdminLoginRoute = () => {
  const { currentAdmin } = useContext(FoodContext);
  return currentAdmin ? <Navigate to="/admin/dashboard" /> : <AdminLogin />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* User Login & Protected Routes */}
        <Route path="/login" element={<UserLoginRoute />} />
        <Route path="/*" element={<ProtectedUserRoute element={<ClientApp />} />} />

        {/* Admin Login & Protected Routes */}
        <Route path="/admin/login" element={<AdminLoginRoute />} />
        <Route path="/admin/*" element={<ProtectedAdminRoute element={<AdminApp />} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
