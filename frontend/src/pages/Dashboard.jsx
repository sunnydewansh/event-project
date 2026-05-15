import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Heart, Search } from 'lucide-react';
import OrganizerCard from '../components/OrganizerCard';
import api from '../api';
import './Dashboard.css';

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Only fetch if user is defined
    if (!user) {
      setLoading(false);
      return;
    }
    
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Assuming backend has a favorites route for users
        const { data } = await api.get('/favorites');
        setFavorites(data.favorites || data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  if (authLoading || loading) {
    return <div className="container loading-state">Loading dashboard...</div>;
  }

  // Basic protected route implementation
  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header glass-panel">
        <div className="user-info">
          <h2>Welcome, {user.name}!</h2>
          <p>{user.email}</p>
        </div>
        <div className="user-stats">
          <div className="stat-box">
            <span className="stat-value">{favorites.length}</span>
            <span className="stat-label">Saved Organizers</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="section-title">
          <Heart size={24} className="title-icon" />
          <h3>Your Favorite Organizers</h3>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-favorites glass-panel">
            <Search size={48} className="empty-icon text-secondary" />
            <h3>No favorites yet</h3>
            <p>You haven't saved any organizers to your favorites.</p>
            <Link to="/organizers" className="btn btn-primary mt-4">
              Browse Organizers
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-3">
            {favorites.map(org => (
              <OrganizerCard 
                key={org._id} 
                organizer={org} 
                onCompare={() => {}} // Basic demo
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
