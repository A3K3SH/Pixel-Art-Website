// src/components/PixelButton.jsx
import React from 'react';

const PixelButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  type = 'button'
}) => {
  const baseClasses = "font-pixelHeader relative inline-block text-center transition-transform pixel-button";
  
  const variantClasses = {
    primary: "bg-pixel-accent hover:bg-pixel-highlight text-dark-bg",
    secondary: "bg-dark-accent hover:bg-gray-700 text-pixel-accent hover:text-pixel-highlight"
  };
  
  const sizeClasses = {
    small: "text-sm px-3 py-1",
    medium: "text-base px-4 py-2",
    large: "text-lg px-6 py-3"
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        ${baseClasses}
        ${variantClasses[variant]} 
        ${sizeClasses[size]}
      `}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default PixelButton;