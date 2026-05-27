import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import restaurantsData from '../data/data';
import './TableReservation.css';

const TableReservation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [reserving, setReserving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [reservationData, setReservationData] = useState({
    customerName: '',
    email: '',
    phoneNumber: '',
    restaurantId: id,
    reservationDate: '',
    timeSlot: '',
    numberOfGuests: 2,
    tableType: ''
  });

  useEffect(() => {
    loadRestaurantDetails();
  }, [id]);

  /**
   * Load restaurant directly from data.js
   */
  const loadRestaurantDetails = () => {
    setError('');
    const found = restaurantsData.find(r => r._id === id);

    if (!found) {
      setError('Restaurant not found.');
      return;
    }

    setRestaurant(found);

    // Set default table type
    if (found.tableConfigurations.length > 0) {
      setReservationData(prev => ({
        ...prev,
        tableType: found.tableConfigurations[0].tableType
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReservationData(prev => ({
      ...prev,
      [name]: name === 'numberOfGuests' ? parseInt(value) || 2 : value,
    }));
  };

  const getTotalAmount = () => {
    return restaurant
      ? restaurant.pricePerPerson * reservationData.numberOfGuests
      : 0;
  };

  const getAvailableTables = () => {
    if (!restaurant || !reservationData.tableType) return 0;
    const config = restaurant.tableConfigurations.find(
      t => t.tableType === reservationData.tableType
    );
    return config ? config.availableTables : 0;
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  /**
   * Submit reservation directly by modifying restaurantsData
   */
  const submitReservation = (e) => {
    e.preventDefault();

    if (!reservationData.customerName || !reservationData.email || !reservationData.phoneNumber) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!validateEmail(reservationData.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!reservationData.reservationDate) {
      setError('Please select a reservation date.');
      return;
    }
    if (!reservationData.timeSlot) {
      setError('Please select a time slot.');
      return;
    }
    if (reservationData.numberOfGuests < 1) {
      setError('Please select at least 1 guest.');
      return;
    }

    const available = getAvailableTables();
    if (available === 0) {
      setError(`No ${reservationData.tableType} tables available.`);
      return;
    }

    setReserving(true);
    setError('');
    setSuccessMessage('');

    // REDUCE availability directly in data.js shared dataset
    const restaurantObj = restaurantsData.find(r => r._id === id);
    const config = restaurantObj.tableConfigurations.find(
      t => t.tableType === reservationData.tableType
    );
    config.availableTables -= 1;

    setSuccessMessage('Your reservation has been successfully created!');
    setReserving(false);
  };

  const goBack = () => navigate('/');

  return (
    <div className="reservation-container">
      <div className="container">
        <button className="back-btn" onClick={goBack}>
          ← Back to Restaurants
        </button>

        {error && !restaurant && (
          <div className="error-message">
            <p>{error}</p>
            <button className="retry-btn" onClick={loadRestaurantDetails}>Retry</button>
          </div>
        )}

        {restaurant && (
          <div className="reservation-content">
            <div className="reservation-grid">

              {/* Restaurant Details Card */}
              <div className="restaurant-details-card">
                <h2 className="card-title">Restaurant Details</h2>

                <div className="restaurant-info">
                  <h3 className="restaurant-name">{restaurant.name}</h3>
                  <p className="restaurant-cuisine">
                    <span className="cuisine-badge">{restaurant.cuisine}</span>
                  </p>
                  <p className="restaurant-description">{restaurant.description}</p>

                  <div className="info-list">
                    <div className="info-item">
                      <span className="info-icon">📍</span>
                      <span className="info-value">{restaurant.location}</span>
                    </div>

                    <div className="info-item">
                      <span className="info-icon">🕐</span>
                      <span className="info-value">{restaurant.openingHours}</span>
                    </div>

                    <div className="info-item">
                      <span className="info-icon">🪑</span>
                      <span className="info-value">
                        {restaurant.tableConfigurations.map((config, idx) => (
                          <div key={idx}>
                            {config.tableType}: {config.availableTables}/{config.totalTables} available
                          </div>
                        ))}
                      </span>
                    </div>

                    <div className="info-item">
                      <span className="info-icon">💰</span>
                      <span className="info-value">${restaurant.pricePerPerson}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reservation Form */}
              <div className="reservation-form-card">
                <h2 className="card-title">Reserve Your Table</h2>

                {successMessage && (
                  <div className="success-alert">
                    <p>{successMessage}</p>
                    <button className="back-to-restaurants-btn" onClick={goBack}>
                      Back to Restaurants
                    </button>
                  </div>
                )}

                {!successMessage && (
                  <form onSubmit={submitReservation} className="reservation-form">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        name="customerName"
                        value={reservationData.customerName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={reservationData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={reservationData.phoneNumber}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Date *</label>
                      <input
                        type="date"
                        name="reservationDate"
                        value={reservationData.reservationDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Time *</label>
                      <input
                        type="time"
                        name="timeSlot"
                        value={reservationData.timeSlot}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Guests *</label>
                      <input
                        type="number"
                        name="numberOfGuests"
                        min="1"
                        max="20"
                        value={reservationData.numberOfGuests}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Table Type *</label>
                      <select
                        name="tableType"
                        value={reservationData.tableType}
                        onChange={handleInputChange}
                        required
                      >
                        {restaurant.tableConfigurations.map((config, idx) => (
                          <option key={idx} value={config.tableType}>
                            {config.tableType} - {config.availableTables} available
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="total-amount">
                      <span>Total Amount:</span>
                      <span>${getTotalAmount()}</span>
                    </div>

                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={reserving || getAvailableTables() === 0}
                    >
                      {reserving ? 'Processing...' : 'Confirm Reservation'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TableReservation;
