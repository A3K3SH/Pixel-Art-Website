// src/components/PortfolioGrid.jsx
import React, { useState } from 'react';
import ArtCard from './ArtCard';
import PixelButton from './PixelButton';
import { artworks } from '../data/artworks';

const PortfolioGrid = () => {
  const [filter, setFilter] = useState('all');
  const categories = ['all', 'characters', 'landscapes', 'animations', 'game assets'];

  const filteredArtworks = filter === 'all' 
    ? artworks 
    : artworks.filter(art => art.category === filter);

  return (
    <div className="portfolio-container">
      <div className="filters flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map(category => (
          <PixelButton 
            key={category}
            size="small"
            variant={filter === category ? 'primary' : 'secondary'}
            onClick={() => setFilter(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </PixelButton>
        ))}
      </div>
      
      <div className="featured-work mb-12">
        {filteredArtworks.length > 0 && (
          <div className="pixel-frame p-2 bg-dark-accent max-w-4xl mx-auto">
            <div className="pixel-inner-frame p-3 bg-dark-bg">
              <img 
                src="/assets/images/wolk-1.png" 
                alt={filteredArtworks[0].title} 
                className="w-full h-auto max-h-[60vh] object-contain"
              />
              <div className="mt-4 p-2">
                <h3 className="text-2xl font-pixelHeader text-pixel-accent">{filteredArtworks[0].title}</h3>
                <p className="text-sm opacity-80 mb-2">{filteredArtworks[0].description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs bg-dark-accent px-2 py-1 rounded pixel-borders inline-block">
                    {filteredArtworks[0].category}
                  </span>
                  <div className="flex gap-2">
                    <button className="text-pixel-accent hover:text-pixel-highlight pixel-button-small" 
                      aria-label="Like artwork">
                      ♥ {filteredArtworks[0].likes}
                    </button>
                    <button className="text-pixel-accent hover:text-pixel-highlight pixel-button-small"
                      aria-label="Save artwork">
                      ⭐ Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtworks.slice(1).map((artwork) => (
          <ArtCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
};

export default PortfolioGrid;