import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getClients, createClient, updateClient, deleteClient, uploadImage } from '../../services/api';
import { PlusIcon, PencilIcon, TrashIcon } from 'lucide-react';

const ClientManager = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentClient, setCurrentClient] = useState({ _id: '', name: '', location: '', quote: '', image: '', imageFile: null });

  useEffect(() => { fetchClients(); }, []);

  const fetchClients = async () => {
    try {
      const data = await getClients();
      setClients(data);
      setLoading(false);
    } catch (e) {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentClient({ ...currentClient, [name]: value });
  };

  const resetForm = () => {
    setCurrentClient({ _id: '', name: '', location: '', quote: '', image: '', imageFile: null });
    setIsEditing(false);
  };

  const handleEdit = (client) => {
    setCurrentClient({ ...client, imageFile: null });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client?')) return;
    await deleteClient(id);
    fetchClients();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let imagePath = currentClient.image;
    if (currentClient.imageFile instanceof File) {
      const uploaded = await uploadImage(currentClient.imageFile);
      imagePath = uploaded.image;
    }
    const payload = { name: currentClient.name, location: currentClient.location, quote: currentClient.quote, image: imagePath };
    if (isEditing) await updateClient(currentClient._id, payload); else await createClient(payload);
    fetchClients();
    resetForm();
  };

  return (
    <div className="min-h-screen bg-gray-100 w-full">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Manage Clients</h1>
          <Link to="/admin" className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Back to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="md:grid md:grid-cols-3 md:gap-6">
          <div className="md:col-span-1 px-4 sm:px-0">
            <h3 className="text-lg font-medium leading-6 text-gray-900">{isEditing ? 'Edit Client' : 'Add New Client'}</h3>
            <p className="mt-1 text-sm text-gray-600">{isEditing ? 'Update client details.' : 'Add a client testimonial.'}</p>
          </div>

          <div className="mt-5 md:mt-0 md:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className="shadow sm:rounded-md sm:overflow-hidden">
                <div className="px-4 py-5 bg-white space-y-6 sm:p-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input type="text" name="name" value={currentClient.name} onChange={handleInputChange} required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Location</label>
                    <input type="text" name="location" value={currentClient.location} onChange={handleInputChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">What they say</label>
                    <textarea name="quote" rows={3} value={currentClient.quote} onChange={handleInputChange} required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Profile Picture</label>
                    <input type="file" accept="image/*" onChange={(e) => setCurrentClient({ ...currentClient, imageFile: e.target.files?.[0] || null })} className="mt-1 block w-full text-sm text-gray-500" />
                  </div>
                </div>
                <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
                  {isEditing && <button type="button" onClick={resetForm} className="mr-3 py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50">Cancel</button>}
                  <button type="submit" className="py-2 px-4 rounded-md text-white bg-sky-500 hover:bg-sky-600">{isEditing ? 'Update' : 'Save'}</button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-lg font-medium mb-4">Clients List</h3>
          {loading ? (
            <div className="flex justify-center items-center h-32"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-sky-500"></div></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 shadow overflow-hidden sm:rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quote</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {clients.map(client => (
                    <tr key={client._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-10 w-10 rounded-full overflow-hidden">
                          <img src={client.image?.startsWith('/') ? `http://localhost:5000${client.image}` : client.image} alt={client.name} className="h-full w-full object-cover" />
                        </div>
                      </td>
                      <td className="px-6 py-4">{client.name}</td>
                      <td className="px-6 py-4">{client.location}</td>
                      <td className="px-6 py-4 max-w-xs truncate">{client.quote}</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleEdit(client)} className="text-indigo-600 hover:text-indigo-900 mr-4"><PencilIcon className="h-5 w-5" /></button>
                        <button onClick={() => handleDelete(client._id)} className="text-red-600 hover:text-red-900"><TrashIcon className="h-5 w-5" /></button>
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

export default ClientManager;

