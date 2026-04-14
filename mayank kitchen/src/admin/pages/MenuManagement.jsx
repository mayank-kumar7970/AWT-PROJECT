import React, { useContext, useState } from 'react';
import { FoodContext } from '../../context/FoodContext';
import { FiTrash2, FiEdit } from 'react-icons/fi';
import '../styles/MenuManagement.css';

const MenuManagement = () => {
  const { menuItems, setMenuItems, restaurants } = useContext(FoodContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    restaurantId: 1,
    image: '🍕'
  });

  const handleAddItem = (e) => {
    e.preventDefault();
    const newItem = {
      id: menuItems.length + 1,
      ...formData,
      price: parseFloat(formData.price)
    };
    setMenuItems([...menuItems, newItem]);
    setFormData({
      name: '',
      price: '',
      category: '',
      restaurantId: 1,
      image: '🍕'
    });
    setShowForm(false);
  };

  const deleteItem = (itemId) => {
    setMenuItems(menuItems.filter(item => item.id !== itemId));
  };

  return (
    <div className="menu-management-page">
      <div className="page-header">
        <h1>Menu Management</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add Menu Item
        </button>
      </div>

      {showForm && (
        <form className="menu-form" onSubmit={handleAddItem}>
          <input
            type="text"
            placeholder="Item Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Price"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            required
          />
          <select
            value={formData.restaurantId}
            onChange={(e) => setFormData({...formData, restaurantId: parseInt(e.target.value)})}
          >
            {restaurants.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <button type="submit" className="submit-btn">Add Item</button>
        </form>
      )}

      <div className="menu-items-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Restaurant</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map(item => {
              const restaurant = restaurants.find(r => r.id === item.restaurantId);
              return (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>{item.category}</td>
                  <td>{restaurant?.name}</td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteItem(item.id)}>
                      <FiTrash2 /> Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MenuManagement;
