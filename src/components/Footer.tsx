import React from 'react';
import { MapPin, Phone, Clock, ArrowUp, Calendar } from 'lucide-react';
import './Footer.css';

interface FooterProps {
  onBookClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookClick }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="luxury-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-crown">👑</span>
              <div className="logo-text">
                <span className="logo-main font-serif">ROYAL PALACE</span>
                <span className="logo-sub font-serif">MARQUEE</span>
                <span className="logo-city">ABBOTTABAD • رائل پیلس ہال</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              A distinguished destination for weddings, Walima ceremonies, and memorable family gatherings in Abbottabad, Pakistan.
            </p>
            <div className="footer-cta-box">
              <button onClick={onBookClick} className="btn-primary btn-sm">
                <Calendar size={16} />
                <span>Book an Event</span>
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title font-serif">Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Royal Palace</a></li>
              <li><a href="#spaces">Venue Highlights</a></li>
              <li><a href="#events">Celebrations & Events</a></li>
              <li><a href="#gallery">Photo Gallery</a></li>
              <li><a href="#reviews">Guest Reviews</a></li>
              <li><a href="#contact">Location & Contact</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title font-serif">Contact Information</h4>
            <div className="footer-contact-items">
              <div className="footer-contact-item">
                <Phone size={16} className="text-gold-bright" />
                <a href="tel:+923135620120" className="footer-link">+92 313 5620120</a>
              </div>

              <div className="footer-contact-item">
                <MapPin size={16} className="text-gold-bright flex-shrink-0" />
                <span>PCB Cricket Ground Road, Nawan Shehr Town, Abbottabad, Pakistan</span>
              </div>

              <div className="footer-contact-item">
                <Clock size={16} className="text-gold-bright" />
                <span>Open Daily • Closes 11:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-gold-divider" />

        <div className="footer-bottom">
          <p className="copyright-text">
            © 2026 Royal Palace Marquee Abbottabad. All rights reserved.
          </p>

          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};
