import React from 'react';
import { NavLink } from 'react-router';

export const HeaderMenu: React.FC = () => {
  return (
    <header className="header-menu" data-testid="header-navigation">
      <div className="header-container">
        <div className="header-logo">
          <span className="logo-sparkle">✨</span>
          <span className="logo-text">UserHub</span>
        </div>
        <nav className="header-nav">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Users
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Contact Us
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
