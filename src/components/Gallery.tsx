import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import './Gallery.css';

interface GalleryItem {
  id: string;
  title: string;
  category: 'venue' | 'stage' | 'food' | 'ambiance';
  categoryLabel: string;
  image: string;
  caption: string;
}

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: '1',
      title: 'Grand Royal Stage',
      category: 'stage',
      categoryLabel: 'Stage Setup',
      image: '/images/royal_stage_mirrors.jpg',
      caption: 'Bridal stage arrangement featuring ornate carved mirrors, crimson drapes, and fresh red floral arch.'
    },
    {
      id: '2',
      title: 'White Floral Gazebo Arch',
      category: 'stage',
      categoryLabel: 'Stage Setup',
      image: '/images/white_floral_gazebo.jpg',
      caption: 'Ethereal white blossom gazebo stage with hanging fairy lights and carved ivory chaise lounge.'
    },
    {
      id: '3',
      title: 'Festive Stage & Dance Floor',
      category: 'events' as any, // mapping to stage/events
      categoryLabel: 'Stage Setup',
      image: '/images/yellow_stage_dancefloor.jpg',
      caption: 'Festive yellow floral backdrop with dedicated wooden dance floor space and hall spot lighting.'
    },
    {
      id: '4',
      title: 'Indoor Banqueting Hall',
      category: 'venue',
      categoryLabel: 'Venue & Halls',
      image: '/images/indoor_dining_hall.jpg',
      caption: 'Spacious hall interior featuring round table arrangements, purple sashes, and standing AC units.'
    },
    {
      id: '5',
      title: 'Outdoor Buffet Setup',
      category: 'food',
      categoryLabel: 'Food & Catering',
      image: '/images/outdoor_buffet.jpg',
      caption: 'Outdoor catering station set under red and white canopy tents with stainless steel chafing dishes.'
    },
    {
      id: '6',
      title: 'Marquee Compound & Parking',
      category: 'ambiance',
      categoryLabel: 'Ambiance',
      image: '/images/exterior_parking.jpg',
      caption: 'View of Royal Palace Marquee compound on PCB Cricket Ground Road with backdrop of Abbottabad hills.'
    }
  ];

  const filterOptions = [
    { key: 'all', label: 'All Photos' },
    { key: 'stage', label: 'Stage Setup' },
    { key: 'venue', label: 'Venue & Halls' },
    { key: 'food', label: 'Food & Catering' },
    { key: 'ambiance', label: 'Ambiance' }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const showNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  };

  const showPrev = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, filteredItems]);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">AUTHENTIC PHOTOGRAPHY</span>
          <h2 className="section-title">
            Explore the <span className="text-gold-gradient">Royal Palace</span>
          </h2>
          <p className="section-subtitle">
            Actual venue photographs capturing our stage designs, dining setups, marquee grounds, and Abbottabad ambiance.
          </p>
        </div>

        {/* Filters */}
        <div className="gallery-filters">
          {filterOptions.map(option => (
            <button
              key={option.key}
              className={`filter-btn ${activeFilter === option.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(option.key)}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="gallery-item-card card-luxury"
              onClick={() => openLightbox(index)}
            >
              <div className="gallery-image-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery-image"
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-badge">
                    <Sparkles size={12} />
                    <span>{item.categoryLabel}</span>
                  </div>
                  <h3 className="gallery-item-title font-serif">{item.title}</h3>
                  <p className="gallery-item-sub">{item.caption}</p>
                  <div className="gallery-zoom-icon">
                    <Maximize2 size={20} className="text-gold-bright" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="lightbox-modal" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close modal">
              <X size={28} />
            </button>

            <button className="lightbox-nav prev" onClick={showPrev} aria-label="Previous image">
              <ChevronLeft size={36} />
            </button>

            <div className="lightbox-image-box">
              <img
                src={filteredItems[selectedImageIndex].image}
                alt={filteredItems[selectedImageIndex].title}
                className="lightbox-image"
              />
              <div className="lightbox-caption-bar">
                <div>
                  <span className="lightbox-category">
                    {filteredItems[selectedImageIndex].categoryLabel}
                  </span>
                  <h4 className="lightbox-title font-serif">
                    {filteredItems[selectedImageIndex].title}
                  </h4>
                  <p className="lightbox-caption">
                    {filteredItems[selectedImageIndex].caption}
                  </p>
                </div>
                <div className="lightbox-counter">
                  {selectedImageIndex + 1} / {filteredItems.length}
                </div>
              </div>
            </div>

            <button className="lightbox-nav next" onClick={showNext} aria-label="Next image">
              <ChevronRight size={36} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
