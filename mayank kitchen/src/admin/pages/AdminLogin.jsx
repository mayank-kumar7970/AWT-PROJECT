import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FoodContext } from '../../context/FoodContext';
import { FiMail, FiLock } from 'react-icons/fi';
import '../styles/AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useContext(FoodContext);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: 'admin@mayank.com',
    password: 'admin123'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await loginAdmin(form.email, form.password);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <div className="admin-login-header">
          <h1>🍕 Mayank Kitchen</h1>
          <h2>Admin Dashboard</h2>
          <p>Authorized Personnel Only</p>
        </div>

        {error && <div className="admin-error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label>Admin Email</label>
            <div className="input-wrapper">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Enter admin email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <FiLock className="input-icon" />
              <input
                type="password"
                placeholder="Enter password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
          </div>

          <button type="submit" className="admin-login-btn" disabled={loading}>
            {loading ? 'Authenticating...' : 'Admin Login'}
          </button>

          <div className="demo-credentials">
            <p>Demo Admin Credentials:</p>
            <small>📧 admin@mayank.com</small>
            <small>🔐 admin123</small>
          </div>
        </form>

        <div className="admin-toggle-auth">
          <p>
            Not an admin?
            <a href="/"> User Login →</a>
          </p>
        </div>
      </div>

      <div className="admin-login-background">
        <div className="admin-bubble bubble1">📊</div>
        <div className="admin-bubble bubble2">📦</div>
        <div className="admin-bubble bubble3">⚙️</div>
        <div className="admin-bubble bubble4">📈</div>
      </div>
    </div>
  );
};

export default AdminLogin;
