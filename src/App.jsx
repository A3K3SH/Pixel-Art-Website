// src/App.jsx
import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import PortfolioGrid from './components/PortfolioGrid';
import CommissionsSection from './components/CommissionsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-pixel-light font-pixel">
      <Header />
      <Navigation activeSection={activeSection} onNavigate={scrollToSection} />
      
      <main className="container mx-auto px-4 py-8 overflow-hidden">
        <section id="home">
          <HeroSection />
        </section>
        
        <section id="gallery" className="py-16">
          <h2 className="text-4xl font-bold mb-8 text-pixel-accent pixel-borders inline-block">Gallery</h2>
          <PortfolioGrid />
        </section>
        
        <section id="commissions" className="py-16">
          <h2 className="text-4xl font-bold mb-8 text-pixel-accent pixel-borders inline-block">Commissions</h2>
          <CommissionsSection />
        </section>
        
        <section id="contact" className="py-16">
          <h2 className="text-4xl font-bold mb-8 text-pixel-accent pixel-borders inline-block">Contact</h2>
          <ContactSection />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;