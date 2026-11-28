import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import './SpacesSection.css';

export const SpacesSection: React.FC = () => {
  const spaces = [
    {
      title: 'Spacious Halls',
      subtitle: 'Indoor Marquee Spaces',
      desc: 'Generous hall layout featuring traditional stage backdrop access, organized banquet seating, and standing air conditioning units for guest comfort.',
      image: '/images/indoor_dining_hall.jpg',
      tag: 'Indoor Hall'
    },
    {
      title: 'Stage & Decorative Setups',
      subtitle: 'Custom Floral & Lighting Options',
      desc: 'Versatile stage arrangements with wooden dance floor spaces, traditional floral arches, mirrored backdrop panels, and festive event lighting.',
      image: '/images/yellow_stage_dancefloor.jpg',
      tag: 'Stage & Decor'
    },
    {
      title: 'Outdoor Dining & Canopy Area',
      subtitle: 'Covered Buffet Setup',
      desc: 'Dedicated outdoor dining area under canopy tents, equipped with stainless steel chafing dishes and spacious buffet lines for large gatherings.',
      image: '/images/outdoor_buffet.jpg',
      tag: 'Outdoor Setup'
    },
    {
      title: 'Large On-Site Parking Lot',
      subtitle: 'Abbottabad Venue Compound',
      desc: 'Substantial parking area situated directly on PCB Cricket Ground Road, allowing easy parking for family and visiting guests.',
      image: '/images/exterior_parking.jpg',
      tag: 'Parking Compound'
    }
  ];

  return (
    <section id="spaces" className="spaces-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">VENUE HIGHLIGHTS</span>
          <h2 className="section-title">
            Space for Every <span className="text-gold-gradient">Celebration</span>
          </h2>
          <p className="section-subtitle">
            Explore the key areas and event setups available at Royal Palace Marquee Abbottabad.
          </p>
        </div>

        <div className="spaces-grid">
          {spaces.map((space, index) => (
            <div key={index} className="space-card card-luxury">
              <div className="space-image-box">
                <img src={space.image} alt={space.title} className="space-image" />
                <div className="space-tag-floating">
                  <Sparkles size={12} className="text-gold-bright" />
                  <span>{space.tag}</span>
                </div>
              </div>

              <div className="space-content">
                <span className="space-subtitle">{space.subtitle}</span>
                <h3 className="space-title font-serif">{space.title}</h3>
                <p className="space-desc">{space.desc}</p>
                <div className="space-card-footer">
                  <a href="#gallery" className="space-link">
                    <span>View in Gallery</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
