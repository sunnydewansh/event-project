import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, LayoutDashboard } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <Link to="/" className="nav-logo text-gradient">
          <h2>EventPro</h2>
        </Link>
        <div className="nav-links">
          <Link to="/organizers" className="nav-link">Browse</Link>
          <Link to="/compare" className="nav-link">Compare</Link>
          
          {user ? (
            <div className="nav-user">
              {user.role === 'admin' ? (
                <Link to="/admin" className="btn btn-secondary">
                  <LayoutDashboard size={18} /> Admin Panel
                </Link>
              ) : (
                <Link to="/dashboard" className="btn btn-secondary">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
              )}
              <button onClick={handleLogout} className="btn btn-danger">
                <LogOut size={18} /> Logout
              </button>
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary">
                <User size={18} /> Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
