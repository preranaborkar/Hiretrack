import { Link } from 'react-router-dom';
import { Briefcase, Mail, MapPin } from 'lucide-react';
import '../styles/footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              <span className="brand-icon">
                <Briefcase size={20} strokeWidth={2.4} />
              </span>
              <span>
                Job<span className="brand-accent">Trackr</span>
              </span>
            </Link>
            <p className="footer-desc">
              Smart job application tracking built to help job seekers stay organized, monitor progress, and land their next role.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <a href="/#how-it-works">How It Works</a>
              </li>
              <li>
                <a href="/#about">About</a>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Sign Up</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Features</h3>
            <ul className="footer-list">
              <li>
                <a href="/#features">Application Tracking</a>
              </li>
              <li>
                <a href="/#features">Status Monitoring</a>
              </li>
              <li>
                <a href="/#features">Smart Search &amp; Filters</a>
              </li>
              <li>
                <a href="/#features">Resume Match Analysis</a>
              </li>
              <li>
                <a href="/#features">Progress Dashboard</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-list">
              <li className="footer-contact-item">
                <Mail size={16} />
                <span>support@jobtrackr.app</span>
              </li>
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span>Remote-first Career Platform</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} JobTrackr. All rights reserved.</span>
          <span>Smart Job Application Tracker</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

