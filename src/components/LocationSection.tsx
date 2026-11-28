import React from 'react';
import { MapPin, Phone, Clock, Navigation, CheckCircle2, MessageCircle, Calendar } from 'lucide-react';
import './LocationSection.css';

interface LocationSectionProps {
  onPlanClick: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ onPlanClick }) => {
  const directionsUrl = "https://www.google.com/maps/search/?api=1&query=Royal+Palace+Marquee+Abbottabad+PCB+Cricket+Ground+Rd";
  const whatsappUrl = "https://wa.me/923135620120?text=Assalamu%20Alaikum,%20I%20would%20like%20to%20inquire%20about%20event%20booking%20at%20Royal%20Palace%20Marquee%20Abbottabad.";

  return (
    <section id="contact" className="location-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">LOCATION & VENUE ACCESS</span>
          <h2 className="section-title">
            Find <span className="text-gold-gradient">Royal Palace</span>
          </h2>
          <p className="section-subtitle">
            Conveniently situated in Nawan Shehr Town, Abbottabad along PCB Cricket Ground Road with access from Stadium Road.
          </p>
        </div>

        <div className="location-grid">
          {/* Details Card */}
          <div className="location-details-card card-luxury">
            <h3 className="details-title font-serif">Royal Palace Marquee</h3>
            <span className="details-sub font-serif">رائل پیلس ہال • ABBOTTABAD</span>

            <div className="gold-divider-start" />

            <div className="info-list">
              <div className="info-item">
                <div className="info-icon-box">
                  <MapPin size={20} className="text-gold-bright" />
                </div>
                <div className="info-text-group">
                  <span className="info-label">Address</span>
                  <p className="info-val">
                    5746+PCX PTCL Exchange, PCB Cricket Ground Rd, <br />
                    Nawan Shehr Town, Abbottabad, Pakistan
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-box">
                  <Phone size={20} className="text-gold-bright" />
                </div>
                <div className="info-text-group">
                  <span className="info-label">Phone Inquiry</span>
                  <p className="info-val">
                    <a href="tel:+923135620120" className="phone-link">+92 313 5620120</a>
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-box">
                  <Clock size={20} className="text-gold-bright" />
                </div>
                <div className="info-text-group">
                  <span className="info-label">Operating Hours</span>
                  <p className="info-val">Open Daily • Closes 11:00 PM</p>
                </div>
              </div>
            </div>

            {/* Accessibility features */}
            <div className="accessibility-block">
              <span className="access-title font-serif">Accessibility Amenities</span>
              <div className="access-tags">
                <div className="access-tag">
                  <CheckCircle2 size={14} className="text-gold-bright" />
                  <span>Wheelchair Accessible Entrance</span>
                </div>
                <div className="access-tag">
                  <CheckCircle2 size={14} className="text-gold-bright" />
                  <span>Wheelchair Accessible Parking</span>
                </div>
                <div className="access-tag">
                  <CheckCircle2 size={14} className="text-gold-bright" />
                  <span>Wheelchair Accessible Restroom</span>
                </div>
              </div>
            </div>

            {/* Contact Actions */}
            <div className="location-actions">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
                <Navigation size={18} />
                <span>Get Directions</span>
              </a>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-whatsapp">
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Map & Visual Embed Card */}
          <div className="location-map-card card-luxury">
            <div className="map-iframe-wrapper">
              <iframe
                title="Royal Palace Marquee Abbottabad Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3298.580173874313!2d73.2384!3d34.1685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38de3165b4c107bf%3A0xbca6d96a1a79f1!2sRoyal%20Palace%20Marquee!5e0!3m2!1sen!2spk!4v1710000000000!5m2!1sen!2spk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="map-overlay-banner">
              <div>
                <h4 className="map-banner-title font-serif">Planning Your Next Celebration?</h4>
                <p className="map-banner-sub">Let Royal Palace be part of your special day in Abbottabad.</p>
              </div>
              <button onClick={onPlanClick} className="btn-primary btn-sm">
                <Calendar size={16} />
                <span>Plan Your Event</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
