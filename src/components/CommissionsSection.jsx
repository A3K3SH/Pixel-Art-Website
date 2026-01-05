// src/components/CommissionsSection.jsx
import React from 'react';
import PixelButton from './PixelButton';

const CommissionsSection = () => {
  const commissionPackages = [
    {
      id: 1,
      title: "Character Sprite",
      description: "Custom pixel art character with walking animations in 4 directions.",
      price: "$75",
      timeframe: "5-7 days",
      features: [
        "16x16, 32x32, or 64x64 resolution",
        "Character design consultation",
        "2 revision rounds",
        "Walking animation (4 directions)",
        "PNG + GIF formats"
      ]
    },
    {
      id: 2,
      title: "Environment Piece",
      description: "Detailed pixel art background, landscape or interior scene.",
      price: "$120",
      timeframe: "7-10 days",
      features: [
        "Up to 320x180 resolution",
        "Consultation on concept",
        "3 revision rounds",
        "Optional parallax layers",
        "High-resolution PNG"
      ]
    },
    {
      id: 3,
      title: "Game Asset Pack",
      description: "Complete set of themed game assets for your project.",
      price: "$300+",
      timeframe: "14-21 days",
      features: [
        "Characters + Environment + Items",
        "Animation sets for characters",
        "Custom color palettes",
        "Tileable textures",
        "Source files included"
      ]
    }
  ];

  return (
    <div>
      <p className="mb-8 max-w-2xl">
        I create custom pixel art for games, websites, and personal projects. Below are my standard 
        commission packages, but I'm happy to discuss custom requests!
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {commissionPackages.map((pkg) => (
          <div key={pkg.id} className="pixel-frame p-1 bg-dark-accent">
            <div className="pixel-inner-frame p-4 bg-dark-bg h-full flex flex-col">
              <h3 className="font-pixelHeader text-2xl text-pixel-accent mb-2">{pkg.title}</h3>
              <p className="text-sm mb-4 flex-grow">{pkg.description}</p>
              
              <div className="bg-dark-accent pixel-borders p-3 mb-4">
                <div className="flex justify-between mb-2">
                  <span className="font-pixelHeader">PRICE:</span>
                  <span className="text-pixel-accent">{pkg.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-pixelHeader">TIMEFRAME:</span>
                  <span>{pkg.timeframe}</span>
                </div>
              </div>
              
              <ul className="mb-4 text-sm">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-start mb-2">
                    <span className="text-pixel-accent mr-2">→</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto text-center">
                <PixelButton onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                  Request This
                </PixelButton>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="font-pixelHeader text-2xl text-pixel-accent mb-4">Custom Requests</h3>
        <p className="mb-6">
          Don't see what you're looking for? I'm open to discussing custom projects 
          of any size. Let's create something amazing together!
        </p>
        <PixelButton onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
          Start Custom Project
        </PixelButton>
      </div>
    </div>
  );
};

export default CommissionsSection;