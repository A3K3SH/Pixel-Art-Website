// src/components/Navigation.jsx
import React from 'react';
import PixelButton from './PixelButton';

const Navigation = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'commissions', label: 'Commissions' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="bg-dark-bg border-b-2 border-dark-accent sticky top-0 z-50 py-3 px-4">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex space-x-2 items-center mb-4 md:mb-0">
          <div className="w-6 h-6 bg-pixel-accent pixel-borders"></div>
          <span className="font-pixelHeader text-xl text-pixel-accent">PORTFOLIO</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          {navItems.map((item) => (
            <PixelButton 
              key={item.id}
              onClick={() => onNavigate(item.id)}
              active={activeSection === item.id}
              size="small"
            >
              {item.label}
            </PixelButton>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;