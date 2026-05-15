import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import './OrganizerCard.css';

const OrganizerCard = ({ organizer, onCompare, isCompared }) => {
  return (
    <div className="organizer-card glass-panel">
      <div className="card-image-wrap">
        <img 
          src={organizer.images?.[0] || 'https://via.placeholder.com/400x250?text=No+Image'} 
          alt={organizer.name} 
          className="card-image" 
        />
        <div className="card-rating">
          <Star size={16} fill="var(--text-primary)" stroke="none" />
          <span>{organizer.averageRating?.toFixed(1) || '0.0'}</span>
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{organizer.name}</h3>
        
        <div className="card-location">
          <MapPin size={16} />
          <span>{organizer.location}</span>
        </div>
        
        <p className="card-price">
          {organizer.formattedPrice || `₹${organizer.priceRange?.min?.toLocaleString()} - ₹${organizer.priceRange?.max?.toLocaleString()}`}
        </p>
        
        <div className="card-services">
          {organizer.services?.slice(0, 3).map((svc, idx) => (
            <span key={idx} className="service-tag">{svc}</span>
          ))}
          {organizer.services?.length > 3 && (
            <span className="service-tag">+{organizer.services.length - 3}</span>
          )}
        </div>
        
        <div className="card-actions">
          <Link to={`/organizer/${organizer._id}`} className="btn btn-primary">
            View Details
          </Link>
          <button 
            onClick={() => onCompare(organizer)} 
            className={`btn ${isCompared ? 'btn-danger' : 'btn-secondary'}`}
          >
            {isCompared ? 'Remove' : 'Compare'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrganizerCard;
