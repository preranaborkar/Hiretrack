import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Briefcase size={20} strokeWidth={2.4} />
          </span>
          <span>
            Job<span className="brand-accent">Trackr</span>
          </span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <a href="/#features" className="nav-link">
              Features
            </a>
          </li>
          <li>
            <a href="/#how-it-works" className="nav-link">
              How It Works
            </a>
          </li>
          <li>
            <a href="/#about" className="nav-link">
              About
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="nav-user-pill">{user?.username}</span>
              <Link to="/dashboard" className="btn btn-outline">
                Dashboard
              </Link>
              <button type="button" className="btn btn-primary" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-links">
            <li>
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <a href="/#features" className="nav-link" onClick={closeMenu}>
                Features
              </a>
            </li>
            <li>
              <a href="/#how-it-works" className="nav-link" onClick={closeMenu}>
                How It Works
              </a>
            </li>
            <li>
              <a href="/#about" className="nav-link" onClick={closeMenu}>
                About
              </a>
            </li>
          </ul>

          <div className="mobile-nav-actions">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-outline btn-full" onClick={closeMenu}>
                  Dashboard ({user?.username})
                </Link>
                <button type="button" className="btn btn-primary btn-full" onClick={handleLogout}>
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-full" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-full" onClick={closeMenu}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

