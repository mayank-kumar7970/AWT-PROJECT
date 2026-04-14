import React, { useContext, useState } from 'react';
import { FoodContext } from '../../context/FoodContext';
import { FiTrash2 } from 'react-icons/fi';
import '../styles/RestaurantManagement.css';

const RestaurantManagement = () => {
  const { restaurants, setRestaurants } = useContext(FoodContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    rating: '',
    deliveryTime: '',
    deliveryFee: '',
    image: '🍕'
  });

  const handleAddRestaurant = (e) => {
    e.preventDefault();
    const newRestaurant = {
      id: restaurants.length + 1,
      ...formData,
      rating: parseFloat(formData.rating)
    };
    setRestaurants([...restaurants, newRestaurant]);
    setFormData({
      name: '',
      description: '',
      rating: '',
      deliveryTime: '',
      deliveryFee: '',
      image: '🍕'
    });
    setShowForm(false);
  };

  const deleteRestaurant = (restaurantId) => {
    setRestaurants(restaurants.filter(r => r.id !== restaurantId));
  };

  return (
    <div className="restaurant-management-page">
      <div className="page-header">
        <h1>Restaurant Management</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add Restaurant
        </button>
      </div>

      {showForm && (
        <form className="restaurant-form" onSubmit={handleAddRestaurant}>
          <input
            type="text"
            placeholder="Restaurant Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Rating (1-5)"
            step="0.1"
            min="1"
            max="5"
            value={formData.rating}
            onChange={(e) => setFormData({...formData, rating: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Delivery Time (e.g., 30-40 min)"
            value={formData.deliveryTime}
            onChange={(e) => setFormData({...formData, deliveryTime: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Delivery Fee (e.g., $2)"
            value={formData.deliveryFee}
            onChange={(e) => setFormData({...formData, deliveryFee: e.target.value})}
            required
          />
          <button type="submit" className="submit-btn">Add Restaurant</button>
        </form>
      )}

      <div className="restaurants-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Rating</th>
              <th>Delivery Time</th>
              <th>Delivery Fee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map(restaurant => (
              <tr key={restaurant.id}>
                <td>#{restaurant.id}</td>
                <td>{restaurant.name}</td>
                <td>{restaurant.description}</td>
                <td>⭐ {restaurant.rating}</td>
                <td>{restaurant.deliveryTime}</td>
                <td>{restaurant.deliveryFee}</td>
                <td>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteRestaurant(restaurant.id)}
                  >
                    <FiTrash2 /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RestaurantManagement;
