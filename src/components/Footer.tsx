import { Instagram, ArrowUp } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onAdminClick?: () => void;
}

export default function Footer({ onAdminClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        
        <div className="footer-top">
          
          <div className="footer-brand" id="footer-brand-column">
            <div className="footer-logo">
              <Logo size={32} showText={true} />
            </div>
            <p className="footer-tagline">
              We build the site. You get the business. High-performance, custom web experiences designed to scale customer lines.
            </p>
            <div className="social-links" id="footer-social-wrapper">
              <a href="https://www.instagram.com/thesitebuilders13?igsh=dHRqZjJzOGV0aDI1" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div className="footer-nav" id="footer-links-row">
            
            <div className="footer-nav-col">
              <h5 className="footer-nav-title">Agency</h5>
              <ul className="footer-nav-links">
                <li><a href="#hero" className="footer-nav-link">Home</a></li>
                <li><a href="#about" className="footer-nav-link">About Us</a></li>
                <li><a href="#booking" className="footer-nav-link">Book Consultation</a></li>
                {onAdminClick && (
                  <li>
                    <button 
                      onClick={onAdminClick} 
                      className="footer-nav-link btn-inline"
                      style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}
                    >
                      Admin Panel
                    </button>
                  </li>
                )}
              </ul>
            </div>

            <div className="footer-nav-col">
              <h5 className="footer-nav-title">Capabilities</h5>
              <ul className="footer-nav-links">
                <li><a href="#about" className="footer-nav-link">Stunning Design</a></li>
                <li><a href="#about" className="footer-nav-link">Conversion Funnels</a></li>
                <li><a href="#about" className="footer-nav-link">Core Web Vitals</a></li>
              </ul>
            </div>

          </div>

        </div>

        <div className="footer-bottom">
          <p id="copyright-text">
            &copy; {currentYear} TheSiteBuilders. All rights reserved. Built with precision for scaling business.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            {onAdminClick && (
              <button 
                onClick={onAdminClick}
                className="btn-inline"
                style={{ fontSize: '0.82rem', color: '#06b6d4', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', background: 'none', border: 'none' }}
              >
                🔒 Admin Panel
              </button>
            )}
            <button 
              onClick={scrollToTop} 
              className="btn-inline" 
              id="back-to-top-btn"
              style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.4)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
