import React from 'react';
import './ServiceCard.css';
import { FaEdit, FaTrashAlt, FaStar, FaShieldAlt, FaClock } from 'react-icons/fa'; // Import necessary icons

// The ServiceCard component
const ServiceCard = ({ service }) => (
  <div className="service-card">
    {service.isPopular && (
      <div className="popular-badge">
        <FaStar />
        <span>POPULAR</span>
      </div>
    )}

    <div className="service-header">
      <h3 className="service-title">{service.title}</h3>
      <p className="service-subtitle">{service.subtitle}</p>
    </div>

    <div className="service-price">
      <span className="current-price">{service.currentPrice}</span>
      {service.originalPrice && (
        <span className="original-price">{service.originalPrice}</span>
      )}
    </div>

    {/* Delivery time is now a separate element */}
    <div className="delivery-time">
      <FaClock className="delivery-icon" />
      <span>{service.deliveryTime}</span>
    </div>

    {/* The main features list with shield icons */}
    <div className="features-list">
      {service.features.map((feature, index) => (
        <div key={index} className="feature-item">
          <FaShieldAlt className="feature-icon" />
          <span>{feature}</span>
        </div>
      ))}
    </div>

    <div className="card-actions">
      <button className="edit-btn">
        <FaEdit />
        <span>Edit</span>
      </button>
      <button className="delete-btn">
        <FaTrashAlt />
        <span>Delete</span>
      </button>
    </div>
  </div>
);

// The data for the service cards
export const servicesData = [
  {
    id: 1,
    title: "1,000 SoundCloud Plays",
    subtitle: "Boost your track with 1,000 high-quality SoundCloud plays from real users.",
    currentPrice: "$4.99",
    originalPrice: "$9.99",
    isPopular: true,
    deliveryTime: "24-48 hours",
    features: [
      "1,000 High-Quality Plays",
      "24-48 Hour Delivery",
      "Real Active Users",
      "Safe & Secure",
      "No Password Required"
    ]
  },
  {
    id: 2,
    title: "5,000 SoundCloud Plays",
    subtitle: "Boost your music reach with premium SoundCloud plays from real users",
    currentPrice: "$19.99",
    originalPrice: "$39.99",
    isPopular: false,
    deliveryTime: "24-48 hours",
    features: [
      "5,000 High-Quality Plays",
      "24/7 Fast Delivery",
      "Real Active Users",
      "Safe & Secure",
      "No Password Required"
    ]
  },
  {
    id: 3,
    title: "500 SoundCloud Likes",
    subtitle: "Get more engagement on your tracks with authentic SoundCloud likes",
    currentPrice: "$7.99",
    originalPrice: null,
    isPopular: false,
    deliveryTime: "24-48 hours",
    features: [
      "500 Real Likes",
      "100% Safe Delivery",
      "Organic Growth",
      "Safe & Secure",
      "No Password Required"
    ]
  },
  {
    id: 4,
    title: "100 SoundCloud Followers",
    subtitle: "Grow your fanbase with real SoundCloud followers who appreciate your music",
    currentPrice: "$12.99",
    originalPrice: null,
    isPopular: false,
    deliveryTime: "24-48 hours",
    features: [
      "100 Real Followers",
      "24 Hour Delivery",
      "Active Profile",
      "Safe & Secure",
      "No Password Required"
    ]
  }
];

export default ServiceCard;