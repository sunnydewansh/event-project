import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OrganizersList from './pages/OrganizersList';
import OrganizerDetail from './pages/OrganizerDetail';
import Compare from './pages/Compare';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/organizers" element={<OrganizersList />} />
          <Route path="/organizer/:id" element={<OrganizerDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--bg-tertiary)', color: 'var(--text-secondary)'}}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Event Platform. All rights reserved.</p>
        </div>
      </footer>
    </AuthProvider>
  );
}

export default App;
