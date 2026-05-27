import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const title = 'DineEasy';

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo/Brand */}
          <div className="logo">
            <Link to="/">
              <span className="logo-icon">🍽️</span>
              <span className="logo-text">{title}</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="nav">
            <ul className="nav-list">
              <li className="nav-item">
                <Link 
                  to="/" 
                  className={location.pathname === '/' ? 'active' : ''}
                >
                  <span className="nav-icon">🏠</span>
                  Restaurants
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;