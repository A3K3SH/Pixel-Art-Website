// src/components/HeroSection.jsx
import React, { useEffect, useRef } from 'react';
import { createPixelatedBackground } from '../utils/pixelEffects';
import PixelButton from './PixelButton';

const HeroSection = () => {
  const heroRef = useRef(null);
  const profileImageRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      createPixelatedBackground(heroRef.current);
    }
    
    // No need to create profile image anymore - we use the real image
  }, []);

  return (
    <div ref={heroRef} className="min-h-[90vh] flex flex-col md:flex-row items-center justify-center gap-8 py-16 px-4 relative">
      <div className="absolute top-0 right-0 h-16 w-16 opacity-30 pixel-decoration-plus"></div>
      <div className="absolute bottom-8 left-8 h-12 w-12 opacity-20 pixel-decoration-circle"></div>
      
      <div className="md:w-1/2 text-center md:text-left md:pr-8 z-10">
        <h2 className="text-5xl md:text-6xl font-bold font-pixelHeader text-pixel-accent mb-4 pixel-text-shadow">
          RETRO-FUTURISTIC<br/>PIXEL ART
        </h2>
        <p className="text-xl mb-6 max-w-xl leading-relaxed text-pixel-light">
          Welcome to my digital canvas where each pixel tells a story. I craft nostalgic yet modern pixel art that captures the essence of retro gaming with a futuristic twist.
        </p>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <PixelButton onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}>
            VIEW GALLERY
          </PixelButton>
          <PixelButton onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} variant="secondary">
            GET IN TOUCH
          </PixelButton>
        </div>
      </div>
      
      <div className="md:w-1/3 flex justify-center z-10">
        <div className="pixel-frame p-2 bg-dark-accent">
          <div className="pixel-inner-frame p-4 bg-dark-bg">
            <img 
              ref={profileImageRef}
              alt="Pixel Artist Profile" 
              className="w-64 h-64 object-cover"
              src="/assets/images/cZveUvrezvY.jpg"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/assets/images/placeholder.svg";
              }}
            />
            <div className="mt-4 text-center">
              <h3 className="text-xl font-pixelHeader text-pixel-accent">PIXEL MASTER</h3>
              <p className="text-sm opacity-80">Digital Artist & Designer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;