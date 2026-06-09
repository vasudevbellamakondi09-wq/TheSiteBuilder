import { Palette, TrendingUp, Zap, CheckCircle } from 'lucide-react';

export default function AboutUs() {
  return (
    <section className="bg-white" id="about">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Our Philosophy</span>
          <h2 className="section-title">Bridging Technical Excellence & Business Growth</h2>
          <p className="section-description">
            A beautiful website is useless if no one visits it. A performance website is useless if it doesn't convert headers into buyers. We align pure engineering with bottom-line results.
          </p>
        </div>

        {/* Detailed Brand Introduction */}
        <div className="about-intro-grid">
          <div className="about-text-content">
            <h3 className="about-intro-heading">
              We design and write the code. You secure the customer pipeline.
            </h3>
            <p className="about-rich-paragraph">
              At <strong>TheSiteBuilders</strong>, we believe your website should be your hardest-working employee. We don't just export code templates or build generic pages. We analyze your customer acquisition funnel, define your target persona, and customize every page block to trigger user action.
            </p>
            <p className="about-rich-paragraph">
              Whether you are an established brand preparing a comprehensive redesign or a breakout business entering the market, we build tailored systems that handle security, layout scaling, and lead inquiries out of the box.
            </p>
          </div>
          
          <div className="accent-border-box">
            <h4 className="accent-box-text" style={{ marginBottom: '1rem' }}>
              Why Business Leaders Choose Us:
            </h4>
            <ul className="benefits-list">
              <li className="benefit-item">
                <div className="benefit-icon-wrapper"><CheckCircle size={18} /></div>
                <span>Zero-Maintenance Hosting Setup</span>
              </li>
              <li className="benefit-item">
                <div className="benefit-icon-wrapper"><CheckCircle size={18} /></div>
                <span>Built-in Search Engine Optimization (SEO)</span>
              </li>
              <li className="benefit-item">
                <div className="benefit-icon-wrapper"><CheckCircle size={18} /></div>
                <span>Responsive layouts crafted for Mobile-first views</span>
              </li>
              <li className="benefit-item">
                <div className="benefit-icon-wrapper"><CheckCircle size={18} /></div>
                <span>Clear call-to-action tracking setup</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3-Column Pillar Feature Grid */}
        <div className="feature-grid" id="about-features-grid">
          
          <div className="feature-card" id="pillar-design">
            <div className="feature-icon-box">
              <Palette size={28} />
            </div>
            <h4 className="feature-card-title">Stunning Design</h4>
            <p className="feature-card-text">
              We engineer beautiful visual identities that project authority and command premium pricing. Each pixel, spacing unit, and font pairing is meticulously calibrated to provide a world-class signature user experience on all device sizes.
            </p>
          </div>

          <div className="feature-card" id="pillar-conversion">
            <div className="feature-icon-box">
              <TrendingUp size={28} />
            </div>
            <h4 className="feature-card-title">Conversion-Focused</h4>
            <p className="feature-card-text">
              We structure details with behavioral science. Our designs use visual heatpaths, psychological layout hierarchies, and hyper-clear CTAs that naturally lead readers towards contacting your sales deck.
            </p>
          </div>

          <div className="feature-card" id="pillar-performance">
            <div className="feature-icon-box">
              <Zap size={28} />
            </div>
            <h4 className="feature-card-title">Lightning Fast Performance</h4>
            <p className="feature-card-text">
              Speed is a customer multiplier. We optimize assets, write bloated-free semantic source code, and achieve perfect PageSpeed ratings. Fast sites retain 4x more visitors and get prioritized higher by search algorithm crawlers.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
