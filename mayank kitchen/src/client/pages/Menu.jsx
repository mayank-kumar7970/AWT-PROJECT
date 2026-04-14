import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FoodContext } from '../../context/FoodContext';
import { FiPlus } from 'react-icons/fi';
import '../styles/Menu.css';

const Menu = () => {
  const { restaurantId } = useParams();
  const { restaurants, menuItems, addToCart } = useContext(FoodContext);
  
  const restaurant = restaurants.find(r => r.id === parseInt(restaurantId)) || restaurants[0];
  const items = menuItems.filter(item => item.restaurantId === (parseInt(restaurantId) || 1));

  const handleAddToCart = (item) => {
    addToCart(item);
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="menu-page">
      <div className="restaurant-header">
        <h1>{restaurant.name}</h1>
        <p>{restaurant.description}</p>
      </div>

      <div className="menu-section">
        <h2>Menu Items</h2>
        <div className="menu-grid">
          {items.length > 0 ? (
            items.map(item => (
              <div key={item.id} className="menu-item-card">
                <div className="item-image">{item.image}</div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="category">{item.category}</p>
                  <div className="item-footer">
                    <span className="price">${item.price}</span>
                    <button 
                      className="add-btn"
                      onClick={() => handleAddToCart(item)}
                    >
                      <FiPlus /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No items available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
