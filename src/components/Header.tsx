import Logo from './Logo';

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  return (
    <header className="header" id="header">
      <div className="container header-container">
        <a href="#hero" className="logo-link" id="header-logo">
          <Logo size={38} showText={true} />
        </a>

        <nav>
          <ul className="nav-links">
            <li>
              <a href="#about" className="nav-link" id="nav-about-link">
                About Us
              </a>
            </li>
            <li>
              <a href="#booking" className="nav-link" id="nav-booking-link">
                Book Consultation
              </a>
            </li>
          </ul>
        </nav>

        <button 
          onClick={(e) => {
            e.preventDefault();
            onContactClick();
          }} 
          className="nav-cta" 
          id="header-cta"
        >
          Contact Us
        </button>
      </div>
    </header>
  );
}

