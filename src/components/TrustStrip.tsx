import React from 'react';
import { Star, MapPin, Car, Building2, CalendarCheck } from 'lucide-react';
import './TrustStrip.css';

export const TrustStrip: React.FC = () => {
  const items = [
    {
      icon: <Star size={20} className="text-gold-bright fill-gold-bright" />,
      title: '4.2 ★ Rating',
      subtitle: '620+ Google Reviews'
    },
    {
      icon: <CalendarCheck size={20} className="text-gold-bright" />,
      title: 'Weddings & Events',
      subtitle: 'Banquet & Marquee Functions'
    },
    {
      icon: <Building2 size={20} className="text-gold-bright" />,
      title: 'Spacious Venue',
      subtitle: 'Halls & Dining Arrangements'
    },
    {
      icon: <Car size={20} className="text-gold-bright" />,
      title: 'Large Parking Area',
      subtitle: 'Free & Paid Parking Lots'
    },
    {
      icon: <MapPin size={20} className="text-gold-bright" />,
      title: 'Abbottabad Location',
      subtitle: 'PCB Cricket Ground Road'
    }
  ];

  return (
    <section className="trust-strip-section">
      <div className="container">
        <div className="trust-strip-card">
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <div className="trust-item">
                <div className="trust-icon-box">
                  {item.icon}
                </div>
                <div className="trust-text">
                  <span className="trust-title font-serif">{item.title}</span>
                  <span className="trust-subtitle">{item.subtitle}</span>
                </div>
              </div>
              {index < items.length - 1 && <div className="trust-divider" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
