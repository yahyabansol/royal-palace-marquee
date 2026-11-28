import React, { useState } from 'react';
import './index.css';
import './App.css';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { SpacesSection } from './components/SpacesSection';
import { EventsSection } from './components/EventsSection';
import { Gallery } from './components/Gallery';
import { ReviewSection } from './components/ReviewSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { ContactModal } from './components/ContactModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Navbar onBookClick={openModal} />

      <main>
        <Hero onPlanClick={openModal} />
        <TrustStrip />
        <AboutSection />
        <FeaturesGrid />
        <SpacesSection />
        <EventsSection onPlanClick={openModal} />
        <Gallery />
        <ReviewSection />
        <LocationSection onPlanClick={openModal} />
      </main>

      <Footer onBookClick={openModal} />
      <MobileActionBar />
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

export default App;
