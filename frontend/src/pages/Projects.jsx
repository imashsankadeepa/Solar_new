import React, { useEffect, useState } from "react";
import { getProjects } from "../services/api";
import "./Projects.css";
import video05 from "../assets/video05.webm";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching projects:", error);
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="solar-page">
        <div className="solar-loader">
          <div className="spinner"></div>
          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="solar-page">
      {/* Header Section */}
      <header className="solar-header">
        <video className="solar-video" autoPlay loop muted playsInline>
          <source src={video05} type="video/webm" />
          Your browser does not support the video tag.
        </video>
        <div className="solar-overlay"></div>
        <div className="solar-header-content">
          <h1 className="solar-title">Our Solar Projects          </h1>
          <p className="solar-subtitle">
            Powering a sustainable future through clean solar energy solutions.
          </p>
          <div className="solar-stats">
            <div className="stat">
              <span className="stat-value9">50+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat">
              <span className="stat-value9">10MW+</span>
              <span className="stat-label">Total Capacity</span>
            </div>
            <div className="stat">
              <span className="stat-value9">95%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </header>

      {/* Projects Section */}
      <section className="solar-projects">
        {projects.length === 0 ? (
          <div className="solar-empty">
            <p>No projects found.</p>
          </div>
        ) : (
          <div className="solar-grid">
            {projects.map((project) => (
              <div key={project._id} className="solar-card">
                <div className="solar-img-wrap">
                  <img
                    src={
                      project.image?.startsWith("/")
                        ? `http://localhost:5000${project.image}`
                        : project.image
                    }
                    alt={project.title}
                    className="solar-img"
                  />
                </div>
                <div className="solar-info">
                  <div className="solar-info-header">
                    <h3>{project.title}</h3>
                    <span className="solar-badge">
                      {project.features
                        ? project.features.charAt(0).toUpperCase() +
                          project.features.slice(1)
                        : "Completed"}
                    </span>
                  </div>
                  <p className="solar-location">{project.location}</p>
                  <p className="solar-desc">{project.description}</p>

                  <div className="solar-details">
                    <h4>Project Details</h4>
                    <ul>
                      {project.name && (
                        <li>
                          <strong>Avarage Daily Genaration:</strong> {project.daily_avg}
                        </li>
                      )}
                      {project.capacity && (
                        <li>
                          <strong>Capacity:</strong> {project.capacity}
                        </li>
                      )}
                      {project.pannels && (
                        <li>
                          <strong>Panels:</strong> {project.pannels}
                        </li>
                      )}
                      
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Projects;
