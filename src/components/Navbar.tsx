import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Spaces', href: '#spaces' },
    { name: 'Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          <a href="#home" className="navbar-logo">
            <div className="logo-crest" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="#ffe3a2" strokeWidth="1.7" strokeLinejoin="round">
                <path d="M6 21 3 10l8 5 5-10 5 10 8-5-3 11ZM7 25h18"/>
                <circle cx="16" cy="16" r="1.4"/>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-main font-serif">ROYAL PALACE</span>
              <span className="logo-sub font-serif">MARQUEE</span>
              <span className="logo-city">ABBOTTABAD • رائل پیلس ہال</span>
            </div>
          </a>

          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <button className="btn-primary btn-nav-cta" onClick={onBookClick}>
              <Calendar className="w-4 h-4" size={16} />
              <span>Ask about dates</span>
            </button>

            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <div className="logo-text">
            <span className="logo-main font-serif">ROYAL PALACE</span>
            <span className="logo-sub font-serif">MARQUEE</span>
            <span className="logo-city">ABBOTTABAD</span>
          </div>
          <button className="drawer-close" onClick={() => setMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="mobile-drawer-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <button
            className="btn-primary w-full"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookClick();
            }}
          >
            <Calendar size={18} />
            <span>Ask about dates</span>
          </button>

          <a href="tel:+923135620120" className="mobile-drawer-call">
            <Phone size={16} />
            <span>+92 313 5620120</span>
          </a>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setMobileMenuOpen(false)} />
      )}
    </>
  );
};
