import React, { useEffect, useState } from 'react';
import { getServices } from '../services/api';
import './Services.css';
import video002 from '../assets/video002.webm';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching services:', error);
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const ServiceCard = ({ title, description, image, features = [] }) => (
    <div className="service-card">
      <img
        src={image}
        alt={title}
        className="service-image"
      />
      <div className="service-content">
        <div className="service-header">
          <div className="service-icon">
            <span>=</span>
          </div>
          <h3 className="service-title">{title}</h3>
        </div>
        <p className="service-description">{description}</p>
        <ul className="service-features">
          {features.map((feature, idx) => (
            <li key={idx} className="service-feature">
              <svg
                className="service-check"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="service-feature-text">{feature}</span>
            </li>
          ))}
        </ul>
        <button className="inquire-btn">
          Inquire Now
        </button>
      </div>
    </div>
  );

  return (
    <div className="services-page">
      {/* Hero Section */}
      <header className="services-hero-section">
        <video
          className="services-hero-video"
          src={video002}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="services-hero-overlay"></div>

       

        <div className="services-header-content">
          <h1 className="services-title">Our Services</h1>
          <p className="services-subtitle">
            We offer a comprehensive range of solar energy solutions to meet your needs.
          </p>
          <div className="services-stats">
            <div className="stat-item">
              <span className="stat-number">20+</span>
              <span className="stat-label">Services Offered</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5kW+</span>
              <span className="stat-label">Avg Installation</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">25Y</span>
              <span className="stat-label">Warranty</span>
            </div>
          </div>
          <button className="contact-btn12">Contact our consultants</button>
        </div>
      </header>

      {/* Services Grid */}
      <div className="services-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="services-grid">
            {services.map(service => (
              <ServiceCard
                key={service._id}
                title={service.title}
                description={service.description}
                image={service.image?.startsWith('/') ? `http://localhost:5000${service.image}` : service.image}
                features={service.features || []}
              />
            ))}
          </div>
        )}
        <div className="custom-solution">
          <div className="solution-content">
            <h3 className="solution-title">Need a custom solution?</h3>
            <div className="solution-text">
              <p>
                Our team of experts can design a solar energy system tailored specifically to your needs.
              </p>
            </div>
            <div className="solution-cta12">
              <button type="button" className="contact-btn">
                Contact our consultants
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
