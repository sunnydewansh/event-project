import { Link } from 'react-router-dom';
import { Search, Star, Filter, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Find the Perfect <br />
              <span className="text-gradient">Event Organizer</span>
            </h1>
            <p className="hero-subtitle">
              Compare tent houses, decorators, and caterers to make your event unforgettable.
            </p>
            <div className="hero-actions">
              <Link to="/organizers" className="btn btn-primary btn-lg">
                Start Exploring <ArrowRight size={20} />
              </Link>
            </div>
            
            <div className="features-grid">
              <div className="feature-card glass-panel">
                <Search className="feature-icon" size={32} />
                <h3>Discover</h3>
                <p>Browse top-rated organizers in your area easily.</p>
              </div>
              <div className="feature-card glass-panel">
                <Filter className="feature-icon" size={32} />
                <h3>Compare</h3>
                <p>Compare services side-by-side to find the best fit.</p>
              </div>
              <div className="feature-card glass-panel">
                <Star className="feature-icon" size={32} />
                <h3>Review</h3>
                <p>Read authentic reviews and ratings from past events.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
