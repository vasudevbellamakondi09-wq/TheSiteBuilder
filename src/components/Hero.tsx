import { ArrowRight } from 'lucide-react';
import Logo from './Logo';

interface HeroProps {
  onContactClick: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-grid">
          
          <div className="hero-content">
            <span className="hero-tag" id="hero-mini-tag">
              <span className="logo-dot">●</span> Premium Web Design Agency
            </span>
            <h1 className="hero-title" id="hero-main-title">
              TheSiteBuilders
              <span className="text-gradient">We build the site.</span>
              <span className="text-gradient">You get the business.</span>
            </h1>
            <p className="hero-description" id="hero-subphrase">
              Most websites are digital brochures. We build conversion machines. 
              Get a custom, elite, high-performance website engineered to turn visitors 
              into repeating customers and amplify your business growth.
            </p>
            
            <div className="hero-actions" id="hero-buttons">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  onContactClick();
                }} 
                className="btn btn-primary" 
                id="hero-primary-cta"
              >
                Book a Free Consultation <ArrowRight size={18} />
              </button>
              <a href="#about" className="btn btn-secondary" id="hero-secondary-cta">
                Learn Our Strategy
              </a>
            </div>

            <div className="hero-stats" id="hero-stats-panel">
              <div className="stat-item" id="stat-speed">
                <span className="stat-num">100%</span>
                <span className="stat-label">Performance Score</span>
              </div>
              <div className="stat-item" id="stat-conversion">
                <span className="stat-num">3.2x</span>
                <span className="stat-label">Average Conversion Increase</span>
              </div>
              <div className="stat-item" id="stat-delivery">
                <span className="stat-num">3 to 4 Days</span>
                <span className="stat-label">Average Launch Time</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


