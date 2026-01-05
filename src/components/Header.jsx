// src/components/Header.jsx
import React, { useEffect, useRef, useState } from 'react';
import { applyPixelationEffect, createPixelatedBackground } from '../utils/pixelEffects';

const Header = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    if (headerRef.current) {
      applyPixelationEffect(headerRef.current);
      createPixelatedBackground(headerRef.current);
    }
  }, []);

  return (
    <header ref={headerRef} className="bg-dark-accent py-8 text-center relative overflow-hidden pixel-element" style={{ position: 'relative' }}>
      <div className="pixel-border-bottom"></div>
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-6xl md:text-7xl font-bold font-pixelHeader text-pixel-accent tracking-wider mb-2 pixel-text-shadow">
          PIXEL ARTIST
        </h1>
        <div className="w-32 h-1 bg-pixel-accent mx-auto my-4 pixel-borders"></div>
        <p className="text-lg text-pixel-light opacity-80 max-w-2xl mx-auto">
          Creating retro-futuristic pixel masterpieces one pixel at a time
        </p>
      </div>
      
      <div className="absolute -bottom-2 right-0 w-20 h-20 opacity-30 pixel-decoration-rocket transform rotate-45"></div>
      <div className="absolute top-0 left-0 w-16 h-16 opacity-30 pixel-decoration-star"></div>
    </header>
  );
};

export default Header;