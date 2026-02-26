import { Link } from 'react-router-dom';
import { Briefcase, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="logo-icon">
                <Briefcase size={24} />
              </div>
              <span className="logo-text">CareerNexus</span>
            </Link>
            <p className="footer-desc">
              Connecting talent with opportunity. Host virtual career fairs 
              and networking events that transform careers.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link"><Linkedin size={20} /></a>
              <a href="#" className="social-link"><Twitter size={20} /></a>
              <a href="#" className="social-link"><Github size={20} /></a>
              <a href="#" className="social-link"><Mail size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Platform</h4>
            <Link to="/fairs">Career Fairs</Link>
            <Link to="/fairs">Upcoming Events</Link>
            <Link to="/fairs">Company Booths</Link>
            <a href="#">For Employers</a>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <a href="#">Resume Tips</a>
            <a href="#">Interview Prep</a>
            <a href="#">Career Blog</a>
            <a href="#">Help Center</a>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 CareerNexus. All rights reserved.</p>
          <p className="footer-made">
            Made with <span className="heart">♥</span> for students & recruiters
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
