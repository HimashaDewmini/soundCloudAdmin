import React from 'react';
import ServiceCard from '../ServiceCard/ServiceCard';
import { servicesData } from '../../data/servicesData';
import './Dashboard.css';

const Dashboard = ({ activeCategory }) => {
  const services = servicesData[activeCategory] || [];

  return (
    <div className="dashboard">
      <div className="add-btn-container">
        <button className="add-btn">
          <span>+</span> Add
        </button>
      </div>

      

      <div className="services-grid">
        {services.length > 0 ? (
          services.map(service => <ServiceCard key={service.id} service={service} />)
        ) : (
          <p>No services available for this category.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
