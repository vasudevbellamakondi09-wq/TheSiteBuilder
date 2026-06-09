import { useState, useEffect } from 'react';
import { X, Instagram, Mail, Copy, Check, ExternalLink, Calendar, MessageSquareShare, ArrowRight } from 'lucide-react';


interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToBooking: () => void;
}

export default function ContactModal({ isOpen, onClose, onNavigateToBooking }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const agencyEmail = 'thesitebuilders13@gmail.com';

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(agencyEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Could not copy text: ', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" id="contact-modal-overlay" onClick={onClose}>
      <div 
        className="modal-content-card" 
        id="contact-modal-main" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header decoration */}
        <div className="modal-header-accent"></div>
        
        {/* Close Button */}
        <button 
          className="modal-close-btn" 
          onClick={onClose} 
          aria-label="Close contact modal"
          id="modal-close-trigger"
        >
          <X size={20} />
        </button>

        <div className="modal-inner">
          {/* Animated decorative element */}
          <div className="modal-icon-header" id="modal-accent-icon">
            <MessageSquareShare size={28} />
          </div>

          <h3 className="modal-title" id="modal-headline">
            Let's Build Something Great
          </h3>
          <p className="modal-subtitle" id="modal-description">
            Choose your preferred channel below. We reply within 2 hours during normal business operations.
          </p>

          <div className="modal-channels-list" id="modal-channels">
            
            {/* Instagram Connection Column */}
            <a 
              href="https://www.instagram.com/thesitebuilders13?igsh=dHRqZjJzOGV0aDI1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="channel-card instagram-channel"
              id="channel-instagram"
            >
              <div className="channel-icon-col">
                <div className="channel-icon-circle insta">
                  <Instagram size={24} />
                </div>
              </div>
              <div className="channel-details-col">
                <span className="channel-label">Connect on Instagram</span>
                <span className="channel-value">@thesitebuilders13</span>
                <span className="channel-action-status">
                  Send Direct Message <ExternalLink size={14} style={{ marginLeft: '4px' }} />
                </span>
              </div>
            </a>

            {/* Email Contact Column */}
            <div 
              className="channel-card email-channel"
              id="channel-email"
              onClick={handleCopyEmail}
            >
              <div className="channel-icon-col">
                <div className="channel-icon-circle email">
                  <Mail size={24} />
                </div>
              </div>
              <div className="channel-details-col">
                <span className="channel-label">Official Email Desktop</span>
                <span className="channel-value">{agencyEmail}</span>
                <span className="channel-action-status">
                  {copied ? (
                    <span className="text-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
                      <Check size={14} /> Copied to Clipboard!
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4.5px' }}>
                      <Copy size={13} /> Click to Copy Address
                    </span>
                  )}
                </span>
              </div>
            </div>

            {/* Alternative Standard Consultation Booking */}
            <div 
              className="channel-card calendar-channel"
              id="channel-calendar"
              onClick={() => {
                onClose();
                onNavigateToBooking();
              }}
            >
              <div className="channel-icon-col">
                <div className="channel-icon-circle calendar">
                  <Calendar size={24} />
                </div>
              </div>
              <div className="channel-details-col">
                <span className="channel-label">Discovery Call</span>
                <span className="channel-value">Free 30-Min Consultation</span>
                <span className="channel-action-status">
                  Schedule on Calendar <ArrowRight size={13} style={{ marginLeft: '2px' }} />
                </span>
              </div>
            </div>

          </div>

          <div className="modal-footer-text">
            <span>Prefer a standard business form?</span>{' '}
            <button 
              className="modal-inline-link"
              onClick={() => {
                onClose();
                onNavigateToBooking();
              }}
            >
              Scroll to booking form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
