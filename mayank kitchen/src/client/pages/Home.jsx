import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FoodContext } from '../../context/FoodContext';
import '../styles/Home.css';

const Home = () => {
  const { restaurants } = useContext(FoodContext);

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to Mayank Kitchen</h1>
        <p>Order delicious food from your favorite restaurants</p>
      </div>

      <div className="restaurants-section">
        <h2>Popular Restaurants</h2>
        <div className="restaurants-grid">
          {restaurants.map(restaurant => (
            <Link to={`/menu/${restaurant.id}`} key={restaurant.id} className="restaurant-card">
              <div className="restaurant-image">{restaurant.image}</div>
              <div className="restaurant-info">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.description}</p>
                <div className="restaurant-meta">
                  <span className="rating">⭐ {restaurant.rating}</span>
                  <span className="delivery">{restaurant.deliveryTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
