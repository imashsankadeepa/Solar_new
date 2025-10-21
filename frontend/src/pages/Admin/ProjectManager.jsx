import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, createProject, updateProject, deleteProject, uploadImage } from '../../services/api';
import { PencilIcon, TrashIcon } from 'lucide-react'; // Removed unused PlusIcon
import './ProjectManager.css';

const ProjectManager = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState({
    _id: '',
    title: '',
    description: '',
    image: '',
    location: '',
    daily_avg: '',
    capacity: '',
   pannels: '',
    features: '',
    imageFile: null,
  });

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      setError('');
      const data = await getProjects();
      setProjects(data || []); // Fallback to empty array
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setError(error.response?.data?.message || error.message || 'Failed to fetch projects');
      setLoading(false);
    }
  };

  const handleInputChange = e => {
    const { name, value } = e.target;
    setCurrentProject({ ...currentProject, [name]: value });
    // Clear error when user types (optional UX improvement)
    if (error) setError('');
  };

  const handleFileChange = e => {
    setCurrentProject({ ...currentProject, imageFile: e.target.files?.[0] || null });
  };

  const resetForm = () => {
    setCurrentProject({ 
      _id: '', 
      title: '', 
      description: '', 
      image: '', 
      location: '', 
     daily_avg: '', 
      capacity: '', 
      pannels: '', 
      features: '', 
     
      imageFile: null 
    });
    setIsEditing(false);
    setError('');
  };

  const handleEdit = (project) => {
    setCurrentProject({
      _id: project._id,
      title: project.title || '',
      description: project.description || '',
      image: project.image || '',
      location: project.location || '',
     daily_avg: project.daily_avg || '',
      features: project.features || '',
      capacity: project.capacity || '',
      pannels: project.pannels || '',
      imageFile: null
    });
    setIsEditing(true);
    setError('');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        setError('');
        await deleteProject(id);
        fetchProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
        setError(error.response?.data?.message || error.message || 'Failed to delete project');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!currentProject.title.trim() || !currentProject.description.trim()) {
      setError('Title and description are required.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      let imagePath = currentProject.image;
      if (currentProject.imageFile instanceof File) {
        const uploaded = await uploadImage(currentProject.imageFile);
        if (!uploaded?.image) {
          throw new Error('Image upload failed');
        }
        imagePath = uploaded.image;
      }

      const payload = {
        title: currentProject.title.trim(),
        description: currentProject.description.trim(),
        image: imagePath,
        location: currentProject.location?.trim() || '',
        features: currentProject.features?.trim() || '',
        capacity: currentProject.capacity?.trim() || '',
       pannels: currentProject.pannels?.trim() || '',
        daily_avg: currentProject.daily_avg?.trim() || '',
      };

      if (isEditing && currentProject._id) {
        await updateProject(currentProject._id, payload);
      } else {
        await createProject(payload);
      }

      await fetchProjects(); // Refetch to update list
      resetForm();
    } catch (error) {
      console.error('Error saving project:', error);
      const errMsg = error.response?.data?.message || error.message || 'Failed to save project';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="project-manager-container">
      <div className="header">
        <div className="header-content">
          <h1 className="page-title">Manage Projects</h1>
          <Link to="/admin" className="back-link">Back to Dashboard</Link>
        </div>
      </div>

      <div className="main-content">
        {/* Error Banner */}
        {error && (
          <div className="error-banner">
            <div className="error-flex">
              <div className="error-content">
                <h3 className="error-title">Error</h3>
                <div className="error-message">{error}</div>
              </div>
            </div>
          </div>
        )}

        <div className="form-grid">
          <div className="sidebar">
            <h3 className="section-title">{isEditing ? 'Edit Project' : 'Add New Project'}</h3>
            <p className="section-desc">{isEditing ? 'Update the project details.' : 'Create a new project.'}</p>
          </div>

          <div className="form-container">
            <form onSubmit={handleSubmit}>
              <div className="form-card">
                <div className="form-inner">
                  <div>
                    <label className="form-label">Title *</label>
                    <input 
                      type="text" 
                      name="title" 
                      required 
                      value={currentProject.title} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>

                  <div>
                    <label className="form-label">Description *</label>
                    <textarea 
                      name="description" 
                      rows={3} 
                      required 
                      value={currentProject.description} 
                      onChange={handleInputChange} 
                      className="form-input"
                    />
                  </div>

                  <div className="input-grid">
                    <div>
                      <label className="form-label">Location</label>
                      <input 
                        type="text" 
                        name="location" 
                        value={currentProject.location} 
                        onChange={handleInputChange} 
                        className="form-input" 
                      />
                    </div>
                    <div>
                      <label className="form-label">Features (Badge)</label>
                      <input 
                        type="text" 
                        name="features" 
                        placeholder="e.g., Industrial" 
                        value={currentProject.features} 
                        onChange={handleInputChange} 
                        className="form-input" 
                      />
                    </div>
                    <div>
                      <label className="form-label">Avarage Daily Genaration</label>
                      <input 
                        type="text" 
                        name="daily_avg" 
                        value={currentProject.name} 
                        onChange={handleInputChange} 
                        className="form-input" 
                      />
                    </div>
                    <div>
                      <label className="form-label">Capacity</label>
                      <input 
                        type="text" 
                        name="capacity" 
                        placeholder="e.g., 2MW" 
                        value={currentProject.capacity} 
                        onChange={handleInputChange} 
                        className="form-input" 
                      />
                    </div>
                    <div>
                      <label className="form-label">pannels</label>
                      <input 
                        type="text" 
                        name="pannels" 
                        placeholder="e.g., 5,600 solar panels" 
                        value={currentProject.pannels} 
                        onChange={handleInputChange} 
                        className="form-input" 
                      />
                    </div>
                    
                  </div>

                  <div>
                    <label className="form-label">Upload Image</label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileChange} 
                      className="form-file" 
                    />
                    {currentProject.image && !currentProject.imageFile && (
                      <p className="current-image-text">Current: {currentProject.image}</p>
                    )}
                  </div>
                </div>

                <div className="form-footer">
                  {isEditing && (
                    <button 
                      type="button" 
                      onClick={resetForm} 
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  )}
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="btn-primary"
                  >
                    {loading ? 'Saving...' : (isEditing ? 'Update' : 'Save')}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="projects-section">
          <h3 className="projects-title">Projects List</h3>
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              {projects.length === 0 && (
                <div className="no-projects">
                  <p className="no-projects-text">No projects found.</p>
                </div>
              )}
              <table className="min-w-full divide-y divide-gray-200 shadow overflow-hidden sm:rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Features</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">daily_avg</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacity</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">pannels</th>
                   
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {projects.map(project => (
                    <tr key={project._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                          {project.image ? (
                            <img 
                              src={project.image.startsWith('/') ? `http://localhost:5000${project.image}` : project.image} 
                              alt={project.title} 
                              className="h-full w-full object-cover" 
                              onError={(e) => { e.target.style.display = 'none'; }} // Hide broken images
                            />
                          ) : (
                            <span className="text-gray-400 text-xs">No Image</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{project.title}</div>
                      </td>
                      <td className="px-6 py-4 max-w-xs">
                        <div className="text-sm text-gray-900 truncate" title={project.description}>{project.description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.location}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.features}</td>
                      <td className="px-6 py-4 max-w-xs">
                        <div className="text-sm text-gray-900 truncate" title={project.daily_avg}>{project.daily_avg}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.capacity}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.pannels}</td>
                     
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          onClick={() => handleEdit(project)} 
                          className="text-indigo-600 hover:text-indigo-900 mr-4 p-1"
                          title="Edit"
                        >
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(project._id)} 
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Delete"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectManager;