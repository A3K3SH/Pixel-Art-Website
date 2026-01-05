// src/components/ArtCard.jsx
import React, { useState } from 'react';

const ArtCard = ({ artwork }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(artwork.likes);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLiked) {
      setLikesCount(prev => prev + 1);
    } else {
      setLikesCount(prev => prev - 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div 
      className="pixel-frame p-1 bg-dark-accent transition-transform duration-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.03)' : 'scale(1)'
      }}
    >
      <div className="pixel-inner-frame p-2 bg-dark-bg">
        <div className="relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
          <img 
            src={artwork.image} 
            alt={artwork.title} 
            className="w-full h-full object-cover"
            style={{
              imageRendering: 'pixelated'
            }}
          />
          
          {isHovered && (
            <div className="absolute inset-0 bg-dark-bg bg-opacity-80 flex flex-col justify-center items-center p-4 transition-opacity duration-200">
              <h3 className="text-xl font-pixelHeader text-pixel-accent mb-2">{artwork.title}</h3>
              <p className="text-xs text-center mb-4">{artwork.description}</p>
              <div className="flex gap-2">
                <button 
                  className={`pixel-button-small ${isLiked ? 'text-pink-500' : 'text-pixel-accent'}`} 
                  onClick={handleLike}
                  aria-label="Like artwork"
                >
                  ♥ {likesCount}
                </button>
                <button 
                  className="pixel-button-small text-pixel-accent"
                  aria-label="View details"
                >
                  View
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="pt-2 flex justify-between items-center">
          <h3 className="text-sm font-pixelHeader text-pixel-accent truncate max-w-[70%]">
            {artwork.title}
          </h3>
          <span className="text-xs bg-dark-accent px-2 py-1 rounded pixel-borders">
            {artwork.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ArtCard;