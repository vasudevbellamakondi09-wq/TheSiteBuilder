import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import AdminModal from './components/AdminModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleNavigateToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-layout" id="the-site-builders-landing">
      {/* Dynamic Header */}
      <Header onContactClick={() => setIsContactOpen(true)} />
      
      {/* Core Page Content wrapper */}
      <main>
        {/* Hero Banner with CTA */}
        <Hero onContactClick={() => setIsContactOpen(true)} />
        
        {/* Core Pillars description layout */}
        <AboutUs />
        
        {/* Interactive Booking Module with validation */}
        <BookingForm />
      </main>

      {/* Footer Navigation and Social anchors */}
      <Footer onAdminClick={() => setIsAdminOpen(true)} />

      {/* Modern Contact Modal (Instagram Link + Copyable Email) */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
        onNavigateToBooking={handleNavigateToBooking}
      />

      {/* Secure Backend Admin leads panel */}
      <AdminModal 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />
    </div>
  );
}

