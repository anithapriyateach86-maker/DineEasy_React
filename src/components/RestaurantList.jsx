import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import restaurantsData from '../data/data';
import './RestaurantList.css';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRestaurants();
  }, []);

  /**
   * Load restaurants directly from data.js (no service layer)
   */
  const loadRestaurants = () => {
    setError('');

    try {
      // Directly load local mock data (instant)
      setRestaurants(restaurantsData);
    } catch (err) {
      console.error('Error loading restaurants:', err);
      setError('Failed to load restaurants. Please try again.');
    }
  };

  /**
   * Get cuisine emoji
   */
  const getCuisineEmoji = (cuisine) => {
    const emojiMap = {
      Italian: '🍝',
      Japanese: '🍣',
      American: '🍔',
      Chinese: '🥡',
      Indian: '🍛',
      Mexican: '🌮',
    };
    return emojiMap[cuisine] || '🍽️';
  };

  return (
    <div className="restaurant-list-container">
      <div className="section-header">
        <h2 className="section-title">Discover Great Restaurants</h2>
        <p className="section-subtitle">Reserve your table at the finest dining destinations</p>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button className="retry-btn" onClick={loadRestaurants}>Retry</button>
        </div>
      )}

      {!error && (
        <div className="restaurants-grid">
          {restaurants.map((restaurant) => (
            <div className="restaurant-card" key={restaurant._id}>
              <div className="restaurant-image">
                <span className="cuisine-icon">{getCuisineEmoji(restaurant.cuisine)}</span>
              </div>

              <div className="restaurant-content">
                <span className="cuisine-badge">{restaurant.cuisine}</span>
                <h3 className="restaurant-name">{restaurant.name}</h3>
                <p className="restaurant-description">{restaurant.description}</p>

                <div className="restaurant-details">
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">{restaurant.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🕐</span>
                    <span className="detail-text">{restaurant.openingHours}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🪑</span>
                    <span className="detail-text">
                      {restaurant.tableConfigurations.map(t => t.tableType).join(', ')}
                    </span>
                  </div>
                </div>

                <div className="restaurant-footer">
                  <div className="price-section">
                    <span className="price-label">Price per person:</span>
                    <span className="price-value">${restaurant.pricePerPerson}</span>
                  </div>

                  <Link to={`/reserve/${restaurant._id}`}>
                    <button className="reserve-btn">Reserve Table</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantList;
