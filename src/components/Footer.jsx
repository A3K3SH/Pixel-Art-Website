// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark-accent border-t-2 border-dark-accent py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-pixelHeader text-pixel-accent">PIXEL ARTIST</h3>
            <p className="text-sm opacity-80">Creating digital pixel art since 2015</p>
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="pixel-social-icon" aria-label="Twitter">
              <div className="w-10 h-10 bg-dark-bg hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">𝕏</span>
              </div>
            </a>
            <a href="#" className="pixel-social-icon" aria-label="Instagram">
              <div className="w-10 h-10 bg-dark-bg hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">📷</span>
              </div>
            </a>
            <a href="#" className="pixel-social-icon" aria-label="Artstation">
              <div className="w-10 h-10 bg-dark-bg hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">🎨</span>
              </div>
            </a>
            <a href="#" className="pixel-social-icon" aria-label="Behance">
              <div className="w-10 h-10 bg-dark-bg hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">🅱️</span>
              </div>
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-6 pt-6 text-center">
          <p className="text-sm opacity-70">
            &copy; {new Date().getFullYear()} Pixel Artist. All rights reserved. 
            <br className="block md:hidden" />
            <span className="hidden md:inline"> | </span>
            Made with 💙 and lots of pixels
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;