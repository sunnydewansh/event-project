import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Phone, Mail, Globe, ArrowLeft } from 'lucide-react';
import api from '../api';
import './OrganizerDetail.css';

const OrganizerDetail = () => {
  const { id } = useParams();
  const [organizer, setOrganizer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrganizerDetails = async () => {
      try {
        setLoading(true);
        // Fetch organizer basic details
        const { data } = await api.get(`/organizers/${id}`);
        setOrganizer(data.organizer || data);
        
        // Fetch reviews separately
        try {
          const reviewsData = await api.get(`/organizers/${id}/reviews`);
          setReviews(reviewsData.data.reviews || reviewsData.data);
        } catch (rErr) {
          console.error("Failed to load reviews:", rErr);
        }
        
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch details');
        setLoading(false);
      }
    };

    fetchOrganizerDetails();
  }, [id]);

  if (loading) return <div className="loading-state">Loading details...</div>;
  if (error) return <div className="error-state">{error}</div>;
  if (!organizer) return <div className="empty-state">Organizer not found.</div>;

  return (
    <div className="container detail-page">
      <Link to="/organizers" className="back-link">
        <ArrowLeft size={20} /> Back to Browse
      </Link>
      
      <div className="detail-header glass-panel">
        <div className="detail-img-container">
          <img 
            src={organizer.images?.[0] || 'https://via.placeholder.com/600x400?text=No+Image'} 
            alt={organizer.name} 
            className="detail-img" 
          />
        </div>
        
        <div className="detail-info">
          <div className="detail-title-row">
            <h2>{organizer.name}</h2>
            <div className="rating-badge">
              <Star fill="currentColor" size={20} />
              <span>{organizer.averageRating?.toFixed(1) || '0.0'} ({organizer.totalReviews || 0} Reviews)</span>
            </div>
          </div>
          
          <div className="detail-location">
            <MapPin size={18} /> {organizer.location}
          </div>
          
          <div className="detail-price-lg">
            {organizer.formattedPrice || `₹${organizer.priceRange?.min?.toLocaleString()} - ₹${organizer.priceRange?.max?.toLocaleString()}`}
          </div>
          
          <p className="detail-desc">{organizer.description}</p>
          
          <div className="services-section">
            <h3>Services Offered</h3>
            <div className="services-list">
              {organizer.services?.map((svc, idx) => (
                <span key={idx} className="service-pill">{svc}</span>
              ))}
            </div>
          </div>
          
          <div className="contact-box glass-panel">
            <h3>Contact Information</h3>
            <div className="contact-item">
              <Phone size={18} /> {organizer.contact?.phone}
            </div>
            {organizer.contact?.email && (
              <div className="contact-item">
                <Mail size={18} /> {organizer.contact.email}
              </div>
            )}
            {organizer.contact?.website && (
              <div className="contact-item">
                <Globe size={18} /> <a href={organizer.contact.website} target="_blank" rel="noreferrer">Website</a>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="reviews-section glass-panel">
        <h3>Reviews & Ratings</h3>
        {reviews.length === 0 ? (
          <p>No reviews yet. Be the first to review!</p>
        ) : (
          <div className="reviews-list grid grid-cols-2">
            {reviews.map(review => (
              <div key={review._id} className="review-card glass-panel">
                <div className="review-header">
                  <div className="reviewer-name">{review.user?.name || 'Anonymous'}</div>
                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? "var(--warning-color, #fbbf24)" : "none"} color={i < review.rating ? "var(--warning-color, #fbbf24)" : "var(--text-secondary)"} />
                    ))}
                  </div>
                </div>
                {review.title && <h4>{review.title}</h4>}
                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerDetail;
