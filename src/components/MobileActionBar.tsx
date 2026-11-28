import React from 'react';
import { Phone, MessageCircle, Navigation } from 'lucide-react';
import './MobileActionBar.css';

export const MobileActionBar: React.FC = () => {
  const directionsUrl = "https://www.google.com/maps/search/?api=1&query=Royal+Palace+Marquee+Abbottabad+PCB+Cricket+Ground+Rd";
  const whatsappUrl = "https://wa.me/923135620120?text=Assalamu%20Alaikum,%20I%20would%20like%20to%20inquire%20about%20Royal%20Palace%20Marquee%20Abbottabad.";

  return (
    <div className="mobile-action-bar">
      <a href="tel:+923135620120" className="action-bar-btn call">
        <Phone size={20} />
        <span>Call</span>
      </a>

      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-bar-btn whatsapp">
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>

      <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="action-bar-btn directions">
        <Navigation size={20} />
        <span>Directions</span>
      </a>
    </div>
  );
};
