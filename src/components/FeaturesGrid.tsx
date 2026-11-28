import React from 'react';
import { Maximize2, Car, HeartHandshake, UtensilsCrossed, Users, Compass } from 'lucide-react';
import './FeaturesGrid.css';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      num: '01',
      title: 'Spacious Venue',
      desc: 'Room to bring family and guests together for memorable celebrations.',
      icon: <Maximize2 size={24} className="text-gold-bright" />
    },
    {
      num: '02',
      title: 'Large Parking Area',
      desc: 'Ample parking space repeatedly highlighted by visitors.',
      icon: <Car size={24} className="text-gold-bright" />
    },
    {
      num: '03',
      title: 'Wedding & Events',
      desc: 'A venue for weddings, family gatherings and different types of functions.',
      icon: <Users size={24} className="text-gold-bright" />
    },
    {
      num: '04',
      title: 'Dining & Food',
      desc: 'Food and dining are frequently mentioned in guest reviews.',
      icon: <UtensilsCrossed size={24} className="text-gold-bright" />
    },
    {
      num: '05',
      title: 'Welcoming Service',
      desc: 'Many visitors highlight cooperative and attentive staff.',
      icon: <HeartHandshake size={24} className="text-gold-bright" />
    },
    {
      num: '06',
      title: 'Easy Access',
      desc: 'Located on PCB Cricket Ground Road, with access from Stadium Road.',
      icon: <Compass size={24} className="text-gold-bright" />
    }
  ];

  return (
    <section className="features-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">DISTINGUISHED OFFERINGS</span>
          <h2 className="section-title">
            Key Features & <span className="text-gold-gradient">Amenities</span>
          </h2>
          <p className="section-subtitle">
            Essential highlights experienced by visitors at Royal Palace Marquee Abbottabad.
          </p>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <div key={index} className="feature-card card-luxury">
              <div className="feature-card-header">
                <div className="feature-icon-wrapper">
                  {item.icon}
                </div>
                <span className="feature-number font-serif">{item.num}</span>
              </div>
              <h3 className="feature-title font-serif">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
              <div className="feature-gold-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
