import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboardIcon, BoxIcon, FileTextIcon, ImageIcon, MonitorIcon } from 'lucide-react';
import './Dashboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="header-content">
          <h1 className="header-title">Vista Solar Admin</h1>
        </div>
      </header>
      <main className="admin-main">
        <div className="main-content">
          <div className="dashboard-border">
            <div className="cards-grid">
              <Link to="/admin/services" className="dashboard-card">
                <div className="card-content">
                  <div className="card-flex">
                    <div className="card-icon-wrapper services-icon">
                      <BoxIcon className="card-icon" />
                    </div>
                    <div className="card-text">
                      <h3 className="card-title">Manage Services</h3>
                      <p className="card-description">
                        Add, edit, or remove services offered by your company.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link to="/admin/projects" className="dashboard-card">
                <div className="card-content">
                  <div className="card-flex">
                    <div className="card-icon-wrapper projects-icon">
                      <ImageIcon className="card-icon" />
                    </div>
                    <div className="card-text">
                      <h3 className="card-title">Manage Projects</h3>
                      <p className="card-description">
                        Update your portfolio with new projects and case studies.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            
              <Link to="/admin/about" className="dashboard-card">
                <div className="card-content">
                  <div className="card-flex">
                    <div className="card-icon-wrapper about-icon">
                      <FileTextIcon className="card-icon" />
                    </div>
                    <div className="card-text">
                      <h3 className="card-title">Manage About Page</h3>
                      <p className="card-description">
                        Update company information and team members.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link to="/admin/ProposalForm" className="dashboard-card">
                <div className="card-content">
                  <div className="card-flex">
                    <div className="card-icon-wrapper proposal-icon">
                      <ImageIcon className="card-icon" />
                    </div>
                    <div className="card-text">
                      <h3 className="card-title">Manage Proposal</h3>
                      <p className="card-description">
                        download yr proposal.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link to="/" className="dashboard-card">
                <div className="card-content">
                  <div className="card-flex">
                    <div className="card-icon-wrapper preview-icon">
                      <MonitorIcon className="card-icon" />
                    </div>
                    <div className="card-text">
                      <h3 className="card-title">Preview Website</h3>
                      <p className="card-description">
                        See how your website looks to visitors.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
           {/* <div className="stats-section">
              <div className="stats-card">
                <div className="stats-content">
                  <h3 className="stats-title">Website Statistics</h3>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-content">
                        <dt className="stat-label">Total Services</dt>
                        <dd className="stat-value">5</dd>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-content">
                        <dt className="stat-label">Total Projects</dt>
                        <dd className="stat-value">5</dd>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-content">
                        <dt className="stat-label">Team Members</dt>
                        <dd className="stat-value">3</dd>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>*/}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;