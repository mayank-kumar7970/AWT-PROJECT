import React, { useContext } from 'react';
import { FoodContext } from '../../context/FoodContext';

const AdminTest = () => {
  const { currentAdmin, orders, restaurants, menuItems } = useContext(FoodContext);

  return (
    <div style={{ padding: '2rem', background: '#fff', margin: '1rem', borderRadius: '8px' }}>
      <h1>✅ Admin Dashboard Loaded!</h1>
      
      <div style={{ marginBottom: '1rem', padding: '1rem', background: '#f0f0f0', borderRadius: '4px' }}>
        <h2>Current Admin:</h2>
        <pre>{JSON.stringify(currentAdmin, null, 2)}</pre>
      </div>

      <div style={{ marginBottom: '1rem', padding: '1rem', background: '#f0f0f0', borderRadius: '4px' }}>
        <h2>Data from Context:</h2>
        <ul>
          <li>Orders: {orders?.length || 0}</li>
          <li>Restaurants: {restaurants?.length || 0}</li>
          <li>Menu Items: {menuItems?.length || 0}</li>
        </ul>
      </div>

      <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
        Refresh Page
      </button>
    </div>
  );
};

export default AdminTest;
