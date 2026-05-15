import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, CheckCircle, XCircle } from 'lucide-react';
import api from '../api';
import './Compare.css';

const Compare = () => {
  // In a real app, you'd want to manage this list in a global context.
  // For this demo, we'll fetch a list of all organizers and randomly 
  // select a few to demonstrate the comparison UI if no state is passed.
  const [compareList, setCompareList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating fetching the user's comparison list
    const fetchDemoCompareList = async () => {
      try {
        const { data } = await api.get('/organizers');
        const organizers = data.organizers || data;
        // Take the first 3 for comparative demo purposes
        setCompareList(organizers.slice(0, 3));
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    
    fetchDemoCompareList();
  }, []);

  const removeCompare = (id) => {
    setCompareList(prev => prev.filter(org => org._id !== id));
  };

  if (loading) return <div className="container loading-state">Loading comparison...</div>;

  if (compareList.length < 2) {
    return (
      <div className="container empty-compare">
        <h2>Comparison Tool</h2>
        <p>Please select at least 2 organizers from the browse page to compare.</p>
        <Link to="/organizers" className="btn btn-primary">Go to Browse</Link>
      </div>
    );
  }

  // Get all unique services across selected organizers
  const allServices = [...new Set(compareList.flatMap(org => org.services))];

  return (
    <div className="container compare-page">
      <Link to="/organizers" className="back-link">
        <ArrowLeft size={20} /> Back to Browse
      </Link>
      
      <h2 className="page-title">Compare Organizers</h2>
      
      <div className="compare-table-wrapper glass-panel">
        <table className="compare-table">
          <thead>
            <tr>
              <th className="feature-col">Features</th>
              {compareList.map(org => (
                <th key={org._id} className="org-col">
                  <div className="org-header">
                    <img 
                      src={org.images?.[0] || 'https://via.placeholder.com/150'} 
                      alt={org.name} 
                      className="org-thumb" 
                    />
                    <h3>{org.name}</h3>
                    <button 
                      className="btn-icon remove-btn" 
                      onClick={() => removeCompare(org._id)}
                      title="Remove from comparison"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="feature-col">Price Range</td>
              {compareList.map(org => (
                <td key={`price-${org._id}`} className="price-cell">
                  {org.formattedPrice || `₹${org.priceRange?.min} - ₹${org.priceRange?.max}`}
                </td>
              ))}
            </tr>
            <tr>
              <td className="feature-col">Rating</td>
              {compareList.map(org => (
                <td key={`rating-${org._id}`}>
                  <strong>{org.averageRating?.toFixed(1) || '0.0'}</strong> ({org.totalReviews || 0} reviews)
                </td>
              ))}
            </tr>
            <tr>
              <td className="feature-col">Location</td>
              {compareList.map(org => (
                <td key={`loc-${org._id}`}>{org.location}</td>
              ))}
            </tr>
            <tr className="section-row">
              <td colSpan={compareList.length + 1}>Services Offered</td>
            </tr>
            {allServices.map(service => (
              <tr key={service}>
                <td className="feature-col highlight-feature">{service}</td>
                {compareList.map(org => (
                  <td key={`${service}-${org._id}`} className="status-cell">
                    {org.services?.includes(service) ? (
                      <CheckCircle className="status-yes" size={24} />
                    ) : (
                      <XCircle className="status-no" size={24} />
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="feature-col"></td>
              {compareList.map(org => (
                <td key={`action-${org._id}`}>
                  <Link to={`/organizer/${org._id}`} className="btn btn-primary" style={{width: '100%'}}>
                    View Profile
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;
