import React, { useEffect, useState } from 'react';
import { getAboutContent } from '../services/api';
import './AboutUs.css';
import about from '../assets/service1.webp';
import contact from '../assets/contact.webm';

const AboutUs = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        const data = await getAboutContent();
        setAboutData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching about content:', error);
        setLoading(false);
      }
    };
    fetchAboutContent();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="logo-spinner-wrapper">
          <img
            className="company-logo"
            src="https://via.placeholder.com/150x50/2196f3/ffffff?text=Your+Logo"
            alt="Company Logo"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div className="spinner"></div>
        </div>
        <p className="loading-text">Loading our story...</p>
      </div>
    );
  }

  if (!aboutData) {
    return (
      <div className="error-container">
        <p>Something went wrong. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-background">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster={about}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          >
            <source src={contact} type="video/webm" />
          </video>
          <img
            className="hero-image"
            src={about}
            alt="Solar panels"
            style={{ display: 'none' }}
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">{aboutData.title}</h1>
          <p className="hero-subtitle04">
            Empowering a sustainable future through innovative solar solutions.
          </p>
        </div>
        <div className="hero-solar-accent">
          <img
            className="solar-accent-image"
            src={about}
            alt="Close-up of solar panel"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="section-container mission-vision-section">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <div className="icon-wrapper">
              <svg
                className="section-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L13.09 8.26L20 9L14.73 14.39L15.91 21.26L12 17.73L8.09 21.26L9.27 14.39L4 9L10.91 8.26L12 2Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
            <h2 className="section-subtitle">Our Mission</h2>
            <p className="section-text">{aboutData.mission}</p>
          </div>
          <div className="vision-card">
            <div className="icon-wrapper">
              <svg
                className="section-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
            <h2 className="section-subtitle">Our Vision</h2>
            <p className="section-text">{aboutData.vision}</p>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="history-section">
        <div className="section-container">
          <div className="history-content-wrapper">
            <h2 className="section-subtitle history-title">Our History</h2>
            <div className="history-timeline">
              {[
                { year: '2010', text: 'Founded with a passion for renewable energy.' },
                { year: '2015', text: 'Launched first commercial solar installation.' },
                { year: '2020', text: 'Expanded to international markets.' },
                { year: '2025', text: 'Leading in AI-optimized solar grids.' },
              ].map((item, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h3 className="timeline-year">{item.year}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="section-text history-text">{aboutData.history}</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="section-container team-section">
        <div className="team-header">
          <h2 className="team-title">Our Team</h2>
          <p className="team-subtitle">
            Meet the dedicated experts driving innovation in solar energy.
          </p>
        </div>
        <div className="team-grid">
          {aboutData?.team && aboutData.team.length > 0 ? (
            aboutData.team.map((member, index) => {
              const teamImageSrc = member.image
                ? (member.image.startsWith('/') ? `http://localhost:5000${member.image}` : member.image)
                : 'https://via.placeholder.com/300x200?text=Team+Member';

              return (
                <div key={index} className="team-card">
                  <div className="team-image-container">
                    <img
                      className="team-member-image"
                      src={teamImageSrc}
                      alt={`${member.name}'s photo`}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/300x200?text=Team+Member';
                      }}
                    />
                    <div className="image-fallback">
                      <svg
                        className="fallback-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="team-card-content">
                    <h3 className="team-member-name">{member.name}</h3>
                    <p className="team-member-position">{member.position}</p>
                    <p className="team-member-bio">{member.bio}</p>

                    <div className="team-skills">
                      {member.skills && member.skills.length > 0 ? (
                        member.skills.map((skill, sIndex) => (
                          <span key={sIndex} className="skill-tag">{skill}</span>
                        ))
                      ) : (
                        <>
                          <span className="skill-tag">Solar Engineering</span>
                          <span className="skill-tag">Renewable Energy</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="no-team-message">Team information is currently unavailable.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;