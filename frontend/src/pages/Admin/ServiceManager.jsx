import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getServices, createService, updateService, deleteService, uploadImage } from '../../services/api';
import './ServiceManager.css';
import { PlusIcon, PencilIcon, TrashIcon } from 'lucide-react';

const ServiceManager = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState({
    _id: '',
    title: '',
    description: '',
    image: '',
    features: [],
    newFeature: '',
    imageFile: null
  });

  useEffect(() => {
    fetchServices();
  }, []);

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

  const handleInputChange = e => {
    const {
      name,
      value
    } = e.target;
    setCurrentService({
      ...currentService,
      [name]: value
    });
  };

  const resetForm = () => {
    setCurrentService({
      _id: '',
      title: '',
      description: '',
      image: '',
      features: [],
      newFeature: '',
      imageFile: null
    });
    setIsEditing(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      let imagePath = currentService.image;
      if (currentService.imageFile instanceof File) {
        const uploaded = await uploadImage(currentService.imageFile);
        imagePath = uploaded.image;
      }

      const payload = {
        title: currentService.title,
        description: currentService.description,
        image: imagePath,
        features: currentService.features
      };

      if (isEditing) await updateService(currentService._id, payload);
      else await createService(payload);
      // Refresh the services list
      fetchServices();
      resetForm();
    } catch (error) {
      console.error('Error saving service:', error);
    }
  };

  const handleEdit = service => {
    setCurrentService({ ...service, features: service.features || [], newFeature: '', imageFile: null });
    setIsEditing(true);
  };

  const handleDelete = async id => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await deleteService(id);
        fetchServices();
      } catch (error) {
        console.error('Error deleting service:', error);
      }
    }
  };

  return (
    <div className="sm-app-container">
      <div className="sm-page-header">
        <div className="sm-container">
          <div className="sm-header-content">
            <h1 className="sm-page-title">
              Manage Services
            </h1>
            <Link to="/admin" className="sm-back-link">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
      <div className="sm-main-container">
        <div className="sm-grid-layout">
          {/* Form */}
          <div className="sm-sidebar-section">
            <div className="sm-sidebar-content">
              <h3 className="sm-section-title">
                {isEditing ? 'Edit Service' : 'Add New Service'}
              </h3>
              <p className="sm-section-description">
                {isEditing ? 'Update the details of the selected service.' : 'Create a new service to display on your website.'}
              </p>
            </div>
          </div>
          <div className="sm-main-form-section">
            <form onSubmit={handleSubmit}>
              <div className="sm-form-wrapper">
                <div className="sm-form-fields">
                  <div>
                    <label htmlFor="title" className="sm-form-label">
                      Title
                    </label>
                    <input type="text" name="title" id="title" required value={currentService.title} onChange={handleInputChange} className="sm-form-input" />
                  </div>
                  <div>
                    <label htmlFor="description" className="sm-form-label">
                      Description
                    </label>
                    <textarea name="description" id="description" rows={3} required value={currentService.description} onChange={handleInputChange} className="sm-form-input"></textarea>
                  </div>
                  <div>
                    <label className="sm-form-label">Features</label>
                    <div className="sm-features-input-group">
                      <input type="text" value={currentService.newFeature} onChange={(e) => setCurrentService({ ...currentService, newFeature: e.target.value })} className="sm-feature-input" placeholder="Add a feature" />
                      <button type="button" onClick={() => currentService.newFeature && setCurrentService({ ...currentService, features: [...currentService.features, currentService.newFeature], newFeature: '' })} className="sm-add-button">
                        <PlusIcon className="sm-icon-small" />
                      </button>
                    </div>
                    <ul className="sm-features-list">
                      {currentService.features.map((f, idx) => (
                        <li key={`${f}-${idx}`} className="sm-feature-item">
                          <span>{f}</span>
                          <button type="button" onClick={() => setCurrentService({ ...currentService, features: currentService.features.filter((_, i) => i !== idx) })} className="sm-remove-feature">Remove</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <label htmlFor="imageFile" className="sm-form-label">
                      Upload Image
                    </label>
                    <input type="file" name="imageFile" id="imageFile" accept="image/*" onChange={(e) => setCurrentService({ ...currentService, imageFile: e.target.files?.[0] || null })} className="sm-form-input" />
                    <p className="sm-form-help">
                      Choose an image to upload. If skipped, existing image/URL will be used.
                    </p>
                  </div>
                </div>
                <div className="sm-form-actions">
                  {isEditing && <button type="button" onClick={resetForm} className="sm-cancel-button">
                      Cancel
                    </button>}
                  <button type="submit" className="sm-submit-button">
                    {isEditing ? 'Update' : 'Save'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="sm-services-list-section">
          <h3 className="sm-services-title">
            Services List
          </h3>
          {loading ? <div className="sm-loading-container">
              <div className="sm-spinner"></div>
            </div> : <div className="sm-table-container">
              <div className="sm-table-overflow">
                <div className="sm-table-inner">
                  <div className="sm-table-wrapper">
                    <table className="sm-data-table">
                      <thead>
                        <tr>
                          <th scope="col" className="sm-table-header-cell">
                            Image
                          </th>
                          <th scope="col" className="sm-table-header-cell">
                            Title
                          </th>
                          <th scope="col" className="sm-table-header-cell">
                            Description
                          </th>
                          <th scope="col" className="sm-table-header-cell sm-table-header-cell--right">
                            Features
                          </th>
                          <th scope="col" className="sm-table-header-cell sm-table-header-cell--right">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="sm-table-body">
                        {services.map(service => <tr key={service._id}>
                            <td className="sm-table-cell">
                              <div className="sm-service-image">
                                <img src={service.image} alt={service.title} className="sm-service-image-img" />
                              </div>
                            </td>
                            <td className="sm-table-cell">
                              <div className="sm-service-title">
                                {service.title}
                              </div>
                            </td>
                            <td className="sm-table-cell-desc">
                              <div className="sm-service-desc">
                                {service.description}
                              </div>
                            </td>
                            <td className="sm-table-cell-desc">
                              <div className="sm-service-details">
                                {service.features}
                              </div>
                            </td>
                            <td className="sm-table-cell-actions">
                              <button onClick={() => handleEdit(service)} className="sm-edit-button">
                                <PencilIcon className="sm-icon-medium" />
                              </button>
                              <button onClick={() => handleDelete(service._id)} className="sm-delete-button">
                                <TrashIcon className="sm-icon-medium" />
                              </button>
                            </td>
                          </tr>)}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>}
        </div>
      </div>
    </div>
  );
};

export default ServiceManager;