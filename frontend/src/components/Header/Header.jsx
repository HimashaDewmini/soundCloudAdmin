import React from "react";
import "./Header.css";
import logoImage from "../../assets/logo.png";

const Header = () => {
  return (
    <header className="header">
      <div className="header__left">
        <div class="logo-container">
          <div class="logo-icon-box">
            <img
              src={logoImage}
              alt="SoundCloudBoost Logo"
              class="logo-image"
            />
          </div>
          <span class="logo-text">Sound Cloud Boost</span>
        </div>
      </div>
      <div className="header__center">
        <div className="search-bar">
          <i className="fas fa-search search-icon"></i>
          <input type="text" placeholder="Search" className="search-input" />
        </div>
      </div>
      <div className="header__right">
        <button className="logout-button">
          <i className="fas fa-sign-out-alt"></i>
          Logout
        </button>
        <div className="user-info">
          <span className="user-name">Mohammed</span>
          <span className="user-status">Checked in at 10.30 am</span>
        </div>
        <div className="user-avatar"></div>
      </div>
    </header>
  );
};

export default Header;
