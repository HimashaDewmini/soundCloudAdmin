import React from 'react';
import './Sidebar.css';
import { FaHeadphones, FaPaintBrush, FaVideo } from 'react-icons/fa';

const Sidebar = ({ activeCategory, setActiveCategory }) => (
  <div className="sidebar">
    <ul className="nav-menu">
      <li className={`nav-item ${activeCategory === 'SoundCloud Boost' ? 'active' : ''}`}>
        <a href="#" className="nav-link" onClick={() => setActiveCategory('SoundCloud Boost')}>
          <div className="nav-content">
            <FaHeadphones className="nav-icon" />
            <span>SoundCloud Boost</span>
          </div>
        </a>
      </li>
      <li className={`nav-item ${activeCategory === 'Graphic Design' ? 'active' : ''}`}>
        <a href="#" className="nav-link" onClick={() => setActiveCategory('Graphic Design')}>
          <div className="nav-content">
            <FaPaintBrush className="nav-icon" />
            <span>Graphic Design</span>
          </div>
        </a>
      </li>
      <li className={`nav-item ${activeCategory === 'Video Editing' ? 'active' : ''}`}>
        <a href="#" className="nav-link" onClick={() => setActiveCategory('Video Editing')}>
          <div className="nav-content">
            <FaVideo className="nav-icon" />
            <span>Video Editing</span>
          </div>
        </a>
      </li>
    </ul>
  </div>
);

export default Sidebar;

