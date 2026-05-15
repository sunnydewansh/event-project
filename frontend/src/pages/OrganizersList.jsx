import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import api from '../api';
import OrganizerCard from '../components/OrganizerCard';
import './OrganizersList.css';

const OrganizersList = () => {
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Compare Feature state (basic version)
  const [compareList, setCompareList] = useState([]);
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchOrganizers = async () => {
      try {
        setLoading(true);
        // The backend route is likely /api/organizers based on conversation history
        const { data } = await api.get('/organizers');
        setOrganizers(data.organizers || data); // Adjust based on API standard format
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch organizers');
        setLoading(false);
      }
    };

    fetchOrganizers();
  }, []);

  const handleCompare = (organizer) => {
    setCompareList((prev) => {
      if (prev.find((item) => item._id === organizer._id)) {
        return prev.filter((item) => item._id !== organizer._id);
      }
      return [...prev, organizer];
    });
  };

  const filteredOrganizers = organizers.filter((org) => {
    if (!searchTerm) return true;
    return (
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.services.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="container organizers-page">
      <div className="page-header">
        <h2>Browse Event Organizers</h2>
        
        <div className="search-bar glass-panel">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, location, or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading organizers...</div>
      ) : error ? (
        <div className="error-state">{error}</div>
      ) : filteredOrganizers.length === 0 ? (
        <div className="empty-state">No organizers found.</div>
      ) : (
        <div className="grid grid-cols-3 organizers-grid">
          {filteredOrganizers.map((org) => (
            <OrganizerCard 
              key={org._id} 
              organizer={org} 
              onCompare={handleCompare}
              isCompared={compareList.some(item => item._id === org._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrganizersList;
