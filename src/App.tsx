import React, { useState } from 'react';
import './index.css';
import './App.css';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SpacesSection } from './components/SpacesSection';
import { EventsSection } from './components/EventsSection';
import { Gallery } from './components/Gallery';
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
        <AboutSection />
        <SpacesSection />
        <EventsSection onPlanClick={openModal} />
        <Gallery />
        <LocationSection onPlanClick={openModal} />
      </main>

      <Footer onBookClick={openModal} />
      <MobileActionBar />
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

export default App;
