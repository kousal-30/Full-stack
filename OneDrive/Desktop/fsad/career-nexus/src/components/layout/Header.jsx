import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Menu, X, ChevronDown, User, LogOut, LayoutDashboard, 
  Calendar, Building2, MessageCircle, Briefcase, LogIn 
} from 'lucide-react';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <Briefcase size={24} />
          </div>
          <span className="logo-text">CareerNexus</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link 
            to="/fairs" 
            className={`nav-link ${isActive('/fairs') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <Calendar size={18} />
            Career Fairs
          </Link>
          
          {user && (
            <Link 
              to="/dashboard" 
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
          )}

          {user?.role === 'admin' && (
            <Link 
              to="/admin" 
              className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <Building2 size={18} />
              Admin
            </Link>
          )}
        </nav>

        <div className="header-actions">
          {user ? (
            <div className="user-menu-container">
              <button 
                className="user-menu-trigger"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="user-avatar"
                />
                <span className="user-name">{user.name}</span>
                <ChevronDown size={16} className={userMenuOpen ? 'rotate' : ''} />
              </button>

              {userMenuOpen && (
                <div className="user-menu">
                  <div className="user-menu-header">
                    <img src={user.avatar} alt={user.name} />
                    <div>
                      <p className="user-menu-name">{user.name}</p>
                      <p className="user-menu-email">{user.email}</p>
                    </div>
                  </div>
                  <div className="user-menu-divider" />
                  <Link 
                    to="/dashboard" 
                    className="user-menu-item"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>
                  <button className="user-menu-item" onClick={handleLogout}>
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-ghost">
                <LogIn size={18} />
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          )}

          <button 
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
