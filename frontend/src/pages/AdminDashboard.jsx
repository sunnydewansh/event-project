import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trash2, Edit, Plus } from 'lucide-react';
import api from '../api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      setLoading(false);
      return;
    }

    const fetchOrganizers = async () => {
      try {
        const { data } = await api.get('/organizers');
        setOrganizers(data.organizers || data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch organizers:', err);
        setLoading(false);
      }
    };

    fetchOrganizers();
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this organizer?')) {
      try {
        await api.delete(`/organizers/${id}`);
        setOrganizers((prev) => prev.filter((org) => org._id !== id));
      } catch (err) {
        console.error('Failed to delete organizer:', err);
        alert('Failed to delete');
      }
    }
  };

  if (authLoading || loading) return <div className="container loading-state">Loading admin dashboard...</div>;

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return (
    <div className="container admin-dashboard">
      <div className="admin-header glass-panel">
        <h2>Admin Dashboard</h2>
        <button className="btn btn-primary">
          <Plus size={18} /> Add New Organizer (Demo)
        </button>
      </div>

      <div className="admin-table-container glass-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Location</th>
              <th>Base Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {organizers.map((org) => (
              <tr key={org._id}>
                <td>{org._id.substring(0, 8)}...</td>
                <td>{org.name}</td>
                <td>{org.location}</td>
                <td>₹{org.priceRange?.min?.toLocaleString()}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon text-accent" title="Edit">
                      <Edit size={18} />
                    </button>
                    <button 
                      className="btn-icon text-danger" 
                      onClick={() => handleDelete(org._id)}
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {organizers.length === 0 && <p className="text-center p-4">No organizers found.</p>}
      </div>
    </div>
  );
};

export default AdminDashboard;
