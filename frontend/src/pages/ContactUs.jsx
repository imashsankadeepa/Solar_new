import React, { useState } from 'react';
import { submitContactForm } from '../services/api';
import { PhoneIcon, MailIcon, MapPinIcon, MapIcon, LinkedinIcon, InstagramIcon, TwitterIcon } from 'lucide-react';
import './ContactUs.css';
import home22 from "../assets/home22.webp";
import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    success: false,
    message: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus({ ...status, submitting: true });
    try {
      const response = await submitContactForm(formData);
      setStatus({
        submitting: false,
        submitted: true,
        success: true,
        message: response.message
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({
        submitting: false,
        submitted: true,
        success: false,
        message: 'Something went wrong. Please try again later.'
      });
    }
  };

  return (
    <div className="contact-page-wrapper">
      {/* Hero Section with Background Image and Animated Accents */}
      <section className="contact-hero-section" style={{ backgroundImage: `url(${home22})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="hero-background-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Contact Us</h1>
            <p className="hero-subtitle">
              Empowering the future with cutting-edge solar technology. Connect with our experts to innovate your energy solutions.
            </p>
          </div>
          {/* Animated Solar Accents */}
          <img 
            src={service1} 
            alt="Solar Panel Accent11" 
            className="hero-solar-accent11" 
            style={{ position: 'absolute', bottom: '15%', right: '8%', width: '180px', height: '180px', zIndex: 3, opacity: 0.5, animation: 'float 4s ease-in-out infinite' }} 
          />
          
          
        </div>
      </section>

      <div className="contact-main-wrapper">
        <div className="contact-layout-grid">
          <div className="contact-details-panel">
            <h2 className="contact-main-heading">Get in Touch</h2>
            <p className="contact-intro-text">
              As a leading tech solar company, we're here to answer your queries on advanced solar solutions, custom installations, or partnership opportunities. Our team responds within 24 hours.
            </p>
            <div className="contact-info-list">
              <div className="contact-info-entry">
                <div className="contact-icon-wrapper">
                  <PhoneIcon className="contact-info-icon" />
                </div>
                <div className="contact-info-content">
                  <a href="tel:+15551234567" className="contact-link">+1 (555) 123-4567</a>
                  <p className="info-subtext">Mon-Fri 8am to 6pm (GMT+5:30)</p>
                </div>
              </div>
              <div className="contact-info-entry">
                <div className="contact-icon-wrapper">
                  <MailIcon className="contact-info-icon" />
                </div>
                <div className="contact-info-content">
                  <a href="mailto:info@agorvista.com" className="contact-link">info@agorvista.com</a>
                </div>
              </div>
              <div className="contact-info-entry">
                <div className="contact-icon-wrapper">
                  <MapPinIcon className="contact-info-icon" />
                </div>
                <div className="contact-info-content">
                  <p>121/1 St Joseph's St</p>
                  <p className="info-subtext">Negombo 11410, Sri Lanka</p>
                </div>
              </div>
            </div>
            <div className="social-media-section">
              <h3 className="social-heading">Follow Us</h3>
              <div className="social-icons-list">
                <a href="https://linkedin.com/company/agorvista" target="_blank" rel="noopener noreferrer" className="social-icon-link">
                  <LinkedinIcon className="social-icon" />
                </a>
                <a href="https://instagram.com/agorvista" target="_blank" rel="noopener noreferrer" className="social-icon-link">
                  <InstagramIcon className="social-icon" />
                </a>
                <a href="https://twitter.com/agorvista" target="_blank" rel="noopener noreferrer" className="social-icon-link">
                  <TwitterIcon className="social-icon" />
                </a>
              </div>
            </div>
          </div>
          <div className="contact-form-panel">
            <h2 className="form-main-heading">Send Us a Message</h2>
            {status.submitted && status.success ? (
              <div className="form-success-alert">
                <div className="success-alert-content">
                  <div className="success-icon-wrapper">
                    <svg className="success-alert-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="success-alert-text">
                    <h3 className="success-alert-title">Message Sent!</h3>
                    <div className="success-alert-description">
                      <p>{status.message}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="contact-form-wrapper">
                <div className="form-field-group">
                  <label htmlFor="name" className="form-field-label">Name</label>
                  <div>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="form-field-input"
                    />
                  </div>
                </div>
                <div className="form-field-group">
                  <label htmlFor="email" className="form-field-label">Email</label>
                  <div>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="form-field-input"
                    />
                  </div>
                </div>
                <div className="form-field-group">
                  <label htmlFor="message" className="form-field-label">Message</label>
                  <div>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="form-field-textarea"
                    ></textarea>
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={status.submitting}
                    className="form-submit-btn"
                  >
                    {status.submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
                {status.submitted && !status.success && (
                  <div className="form-error-alert">{status.message}</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full Page Map Section */}
      <section className="contact-full-map-section">
        <div className="map-heading-wrapper">
          <MapIcon className="map-icon" />
          <h2 className="map-heading">Our Location</h2>
        </div>
        <div className="full-map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.123456789!2d79.8375!3d7.2075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTInMjcnLjAiTiA3OcKwNTAnMTUuNiJF!5e0!3m2!1sen!2sus!4v1728700000000!5m2!1sen!2sus"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Agorvista Location"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;