import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAboutContent, updateAboutContent, uploadImage } from '../../services/api';
import { PlusIcon, MinusIcon } from 'lucide-react';
import './AboutManager.css';

const AboutManager = () => {
  const [loading, setLoading] = useState(true);
  const [aboutData, setAboutData] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    fetchAboutContent();
  }, []);

  const fetchAboutContent = async () => {
    try {
      const data = await getAboutContent();
      setAboutData({
        title: data.title,
        mission: data.mission,
        vision: data.vision,
        history: data.history
      });
      setTeamMembers(data.team || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching about content:', error);
      setLoading(false);
    }
  };

  const handleInputChange = e => {
    const {
      name,
      value
    } = e.target;
    setAboutData({
      ...aboutData,
      [name]: value
    });
  };

  const handleTeamMemberChange = (index, field, value) => {
    const updatedTeamMembers = [...teamMembers];
    updatedTeamMembers[index] = {
      ...updatedTeamMembers[index],
      [field]: value
    };
    setTeamMembers(updatedTeamMembers);
  };

  const handleTeamImageChange = async (index, file) => {
    try {
      const uploaded = await uploadImage(file);
      handleTeamMemberChange(index, 'image', uploaded.image);
    } catch (e) {
      alert('Failed to upload image');
    }
  };

  const addTeamMember = () => {
    setTeamMembers([...teamMembers, {
      name: '',
      position: '',
      bio: ''
    }]);
  };

  const removeTeamMember = index => {
    const updatedTeamMembers = teamMembers.filter((_, i) => i !== index);
    setTeamMembers(updatedTeamMembers);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const updatedContent = {
        ...aboutData,
        team: teamMembers
      };
      await updateAboutContent(updatedContent);
      alert('About page content updated successfully!');
    } catch (error) {
      console.error('Error updating about content:', error);
      alert('Failed to update about page content.');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="admin-header">
        <div className="header-content">
          <div className="header-flex">
            <h1 className="page-title">Manage About Page</h1>
            <Link to="/admin" className="back-button">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
      <div className="main-content">
        <form onSubmit={handleSubmit}>
          <div className="section-card mb-8">
            <div className="card-body">
              <div className="section-header">
                <h3 className="section-title">Company Information</h3>
                <p className="section-description">Update the main information displayed on the About Us page.</p>
              </div>
              <div className="form-group">
                <label htmlFor="title" className="form-label">Page Title</label>
                <input type="text" name="title" id="title" required value={aboutData.title} onChange={handleInputChange} className="form-input" />
              </div>
              <div className="form-group">
                <label htmlFor="mission" className="form-label">Mission</label>
                <textarea name="mission" id="mission" rows={3} required value={aboutData.mission} onChange={handleInputChange} className="form-textarea"></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="vision" className="form-label">Vision</label>
                <textarea name="vision" id="vision" rows={3} required value={aboutData.vision} onChange={handleInputChange} className="form-textarea"></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="history" className="form-label">Company History</label>
                <textarea name="history" id="history" rows={5} required value={aboutData.history} onChange={handleInputChange} className="form-textarea"></textarea>
              </div>
            </div>
          </div>
          <div className="section-card">
            <div className="card-body">
              <div className="section-header">
                <h3 className="section-title">Team Members</h3>
                <p className="section-description">Add or update team members displayed on the About Us page.</p>
              </div>
              {teamMembers.map((member, index) => (
                <div key={index} className="team-member-section">
                  <div className="member-header">
                    <h4 className="member-title">Team Member #{index + 1}</h4>
                    <button type="button" onClick={() => removeTeamMember(index)} className="remove-button">
                      <MinusIcon className="icon-small" />
                    </button>
                  </div>
                  <div className="input-grid">
                    <div className="form-group">
                      <label htmlFor={`name-${index}`} className="form-label">Name</label>
                      <input type="text" id={`name-${index}`} value={member.name} onChange={e => handleTeamMemberChange(index, 'name', e.target.value)} required className="form-input" />
                    </div>
                    <div className="form-group">
                      <label htmlFor={`position-${index}`} className="form-label">Position</label>
                      <input type="text" id={`position-${index}`} value={member.position} onChange={e => handleTeamMemberChange(index, 'position', e.target.value)} required className="form-input" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Profile Picture</label>
                    <div className="image-upload">
                      <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && handleTeamImageChange(index, e.target.files[0])} className="file-input" />
                      {member.image && <img src={member.image.startsWith('/') ? `http://localhost:5000${member.image}` : member.image} alt={member.name} className="profile-img" />}
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor={`bio-${index}`} className="form-label">Bio</label>
                    <textarea id={`bio-${index}`} value={member.bio} onChange={e => handleTeamMemberChange(index, 'bio', e.target.value)} required rows={3} className="form-textarea"></textarea>
                  </div>
                </div>
              ))}
              <div className="add-button-container">
                <button type="button" onClick={addTeamMember} className="add-button">
                  <PlusIcon className="icon-small mr-2" />
                  Add Team Member
                </button>
              </div>
            </div>
            <div className="card-footer">
              <button type="submit" className="submit-button">Save Changes</button>
            </div>
          </div>
        </form>
        <div className="preview-container">
          <Link to="/about" target="_blank" rel="noopener noreferrer" className="preview-button">
            Preview About Page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutManager;