import React, { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';

const App = () => {
  const [activeCategory, setActiveCategory] = useState('SoundCloud Boost');

  return (
    <div>
      <Header />
      <div className="main-layout">
        <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <Dashboard activeCategory={activeCategory} />
      </div>
    </div>
  );
};

export default App;
