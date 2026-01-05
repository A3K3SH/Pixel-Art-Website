// src/data/artworks.js

// Generate a pixel art image as a data URL
const generatePixelArtDataURL = (width, height, options = {}) => {
    const {
      bgColor = '#252525',
      palette = ['#E8EBC6', '#babd8d', '#77787b', '#474744'],
      pixelSize = 8,
      type = 'abstract'
    } = options;
    
    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Fill background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
    
    // Generate different types of pixel art based on the type parameter
    switch (type) {
      case 'cityscape':
        generateCityscape(ctx, width, height, pixelSize, palette);
        break;
      case 'character':
        generateCharacter(ctx, width, height, pixelSize, palette);
        break;
      case 'landscape':
        generateLandscape(ctx, width, height, pixelSize, palette);
        break;
      case 'ui':
        generateUi(ctx, width, height, pixelSize, palette);
        break;
      case 'animation':
        generateAnimationFrame(ctx, width, height, pixelSize, palette);
        break;
      default:
        generateAbstract(ctx, width, height, pixelSize, palette);
    }
    
    // Return as data URL
    return canvas.toDataURL('image/png');
  };
  
  // Generate abstract pixel art
  const generateAbstract = (ctx, width, height, pixelSize, palette) => {
    for (let x = 0; x < width; x += pixelSize) {
      for (let y = 0; y < height; y += pixelSize) {
        if (Math.random() > 0.7) {
          ctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
          ctx.fillRect(x, y, pixelSize, pixelSize);
        }
      }
    }
  };
  
  // Generate a cityscape
  const generateCityscape = (ctx, width, height, pixelSize, palette) => {
    // Sky
    ctx.fillStyle = palette[3];
    ctx.fillRect(0, 0, width, height / 2);
    
    // Stars
    for (let i = 0; i < 50; i++) {
      const x = Math.floor(Math.random() * width / pixelSize) * pixelSize;
      const y = Math.floor(Math.random() * (height/2) / pixelSize) * pixelSize;
      ctx.fillStyle = palette[0];
      ctx.fillRect(x, y, pixelSize, pixelSize);
    }
    
    // Buildings
    const numBuildings = Math.floor(width / (pixelSize * 5));
    for (let i = 0; i < numBuildings; i++) {
      const buildingWidth = pixelSize * (3 + Math.floor(Math.random() * 5));
      const buildingHeight = pixelSize * (10 + Math.floor(Math.random() * 20));
      const x = i * (width / numBuildings);
      const y = height - buildingHeight;
      
      ctx.fillStyle = palette[2];
      ctx.fillRect(x, y, buildingWidth, buildingHeight);
      
      // Windows
      for (let wx = x + pixelSize; wx < x + buildingWidth - pixelSize; wx += pixelSize * 2) {
        for (let wy = y + pixelSize; wy < height - pixelSize; wy += pixelSize * 2) {
          if (Math.random() > 0.3) {
            ctx.fillStyle = palette[0];
            ctx.fillRect(wx, wy, pixelSize, pixelSize);
          }
        }
      }
    }
  };
  
  // Generate a character
  const generateCharacter = (ctx, width, height, pixelSize, palette) => {
    // Center the character
    const centerX = Math.floor(width / 2 / pixelSize) * pixelSize;
    const centerY = Math.floor(height / 2 / pixelSize) * pixelSize;
    
    // Head
    ctx.fillStyle = palette[0];
    const headSize = pixelSize * 5;
    ctx.fillRect(centerX - headSize/2, centerY - headSize - pixelSize*2, headSize, headSize);
    
    // Eyes
    ctx.fillStyle = palette[3];
    ctx.fillRect(centerX - pixelSize - pixelSize/2, centerY - headSize - pixelSize, pixelSize, pixelSize);
    ctx.fillRect(centerX + pixelSize/2, centerY - headSize - pixelSize, pixelSize, pixelSize);
    
    // Body
    ctx.fillStyle = palette[1];
    ctx.fillRect(centerX - pixelSize*3, centerY - pixelSize*2, pixelSize*6, pixelSize*8);
    
    // Arms
    ctx.fillRect(centerX - pixelSize*5, centerY, pixelSize*2, pixelSize*4);
    ctx.fillRect(centerX + pixelSize*3, centerY, pixelSize*2, pixelSize*4);
    
    // Legs
    ctx.fillStyle = palette[2];
    ctx.fillRect(centerX - pixelSize*2, centerY + pixelSize*6, pixelSize*2, pixelSize*4);
    ctx.fillRect(centerX + pixelSize*0, centerY + pixelSize*6, pixelSize*2, pixelSize*4);
  };
  
  // Generate a landscape
  const generateLandscape = (ctx, width, height, pixelSize, palette) => {
    // Sky
    ctx.fillStyle = palette[3];
    ctx.fillRect(0, 0, width, height * 0.6);
    
    // Sun or moon
    ctx.fillStyle = palette[0];
    const celestialSize = pixelSize * 4;
    ctx.fillRect(width * 0.8, height * 0.2, celestialSize, celestialSize);
    
    // Mountains
    ctx.fillStyle = palette[2];
    const mountainHeight = height * 0.3;
    for (let x = 0; x < width; x += pixelSize) {
      const h = Math.sin(x * 0.01) * mountainHeight + Math.random() * pixelSize * 3;
      ctx.fillRect(x, height * 0.6 - h, pixelSize, h);
    }
    
    // Ground
    ctx.fillStyle = palette[1];
    ctx.fillRect(0, height * 0.6, width, height * 0.4);
    
    // Trees or structures
    for (let i = 0; i < 10; i++) {
      const x = Math.floor(Math.random() * width / pixelSize) * pixelSize;
      const y = height * 0.6 - pixelSize * 3;
      ctx.fillStyle = palette[0];
      ctx.fillRect(x, y, pixelSize * 2, pixelSize * 3);
      ctx.fillStyle = palette[3];
      ctx.fillRect(x - pixelSize, y - pixelSize * 3, pixelSize * 4, pixelSize * 3);
    }
  };
  
  // Generate UI elements
  const generateUi = (ctx, width, height, pixelSize, palette) => {
    // Background
    ctx.fillStyle = palette[3];
    ctx.fillRect(0, 0, width, height);
    
    // Header
    ctx.fillStyle = palette[2];
    ctx.fillRect(pixelSize, pixelSize, width - pixelSize*2, pixelSize*4);
    
    // Buttons
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = palette[1];
      ctx.fillRect(pixelSize*2 + i*(pixelSize*8), pixelSize*8, pixelSize*6, pixelSize*3);
      ctx.fillStyle = palette[0];
      ctx.fillRect(pixelSize*3 + i*(pixelSize*8), pixelSize*9, pixelSize*4, pixelSize);
    }
    
    // Content boxes
    ctx.fillStyle = palette[2];
    ctx.fillRect(pixelSize, pixelSize*14, width - pixelSize*2, pixelSize*10);
    ctx.fillStyle = palette[0];
    ctx.fillRect(pixelSize*3, pixelSize*16, width - pixelSize*6, pixelSize*6);
  };
  
  // Generate animation frame
  const generateAnimationFrame = (ctx, width, height, pixelSize, palette) => {
    // Background pattern
    for (let x = 0; x < width; x += pixelSize * 2) {
      for (let y = 0; y < height; y += pixelSize * 2) {
        if (Math.random() > 0.8) {
          ctx.fillStyle = palette[3];
          ctx.fillRect(x, y, pixelSize, pixelSize);
        }
      }
    }
    
    // Central animated element
    const centerX = Math.floor(width / 2 / pixelSize) * pixelSize;
    const centerY = Math.floor(height / 2 / pixelSize) * pixelSize;
    
    ctx.fillStyle = palette[0];
    const size = pixelSize * 12;
    
    // Draw a simple animated character or object
    ctx.fillRect(centerX - size/4, centerY - size/2, size/2, size);
    ctx.fillStyle = palette[1];
    ctx.fillRect(centerX - size/2, centerY, size/4, size/2);
    ctx.fillRect(centerX + size/4, centerY, size/4, size/2);
    ctx.fillStyle = palette[2];
    ctx.fillRect(centerX - size/8, centerY - size/3, size/4, size/6);
  };
  
  // Simple placeholder image data URLs for our artworks
  const placeholders = {
    cityscape: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAAAyCAYAAACqNX6+AAAACXBIWXMAAAsTAAALEwEAmpwYAAABFUlEQVR4nO3YsQ3CMBRF0VdGuqQcKOjtokw2I5AIKNmCDQhbUGcgFEV0KahcnNHzJd+2zpXlp5eMMUYTAOCPJiPNbs1xeGRbExGxqZsyW9Tv9Z203ZrbtM8h23MZ4+l83Lctw99KRCwXy7JcfbcbxOmQQ/adjH0/5JBDJwP40qbfPSvqul52svmDhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSGBIYEhgSfNz33r45fu+uPfe8vdH+M4+qyfj3f83hVRjwLAGBk3kA7QfDiM7eKAAAAAElFTkSuQmCC",
    character: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAABjElEQVR4nO3cMUrEQBiG4XfUsrQUr6BH0MZiWW/gQbyDXsDGQ3gHxUpsLKwk9haCRRQNMeC/O0Pmm+d5ymSaCcPHZJKdJEmSJEmSJEmSJEmSJEmSpL8tgBVwAm6BB+AV+AC+E28fwAtwD1wDx8ABMLMKdlkCN8B76sOtpb3vcwlwkNhL6kPslb0BJylHQeqD63Xv48Q+Uh9ar+4NHIYcpz6s3tl9yogtHcA8tRYQCwixgBALCLGAEAsIsYAQCwixgBALCLGAEAsIsYAQCwixgBALCLGAEAsIsYAQCwixgBALCLGAEAsIsYAQCwixgBALCLGAEAsIsYAQC0id3ibebxtm/vqGxec5HJDXidjTDeexWXD6Ka+5f5H6gHp3V8BJylnqA+qVLRlwwZg9LxiXBWObSWrXMrFnGoZ+ef5vL/+V8xXDrXnxjfl+4jfkLFj7nJl7ZLj5dwlcpNaT5D+YM9zL2PLnNnc5Y8cJ3fZegOH25+4PdZIkSZIkSZIkSZIkSZIkSZJG7RvQAvigCxxJGwAAAABJRU5ErkJggg==",
    landscape: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAAAyCAYAAACqNX6+AAAACXBIWXMAAAsTAAALEwEAmpwYAAABWUlEQVR4nO2ZQQ6DMAwEyZGX8IiW/v8xfKKV+pLWqlQQBCdObGd2JOvWkLFxCFAGAAAAAAAAAAAAAAArcZqm87u6rvdlvKqqfR9vxkVcXbksy6pQ8PMppbRt2+b3tm3LOZ3b2p0AckBUFDXefd97RF3XJ/9MgJSHKPNao6z7PSBqlyy7ZIXEqrranzwrpbRvWJn1JsuqsoYVXv+j+c9Fv4DEGj+OY47mGCXFU/8CEiNjCYiylbVRYkOJov4FJM5JueuEkNJPbscCpDzk/mbNLUZLvpyY1r+AxKaeTqfsS+THXpfG6V9AYmTEYkuJatbCYqnEmKQ4RAASC5BYICAFQEK+KkAaDtgBUgIkF4AUHLADpARILgApOGAHSAmQXABScMAOkBIguQCk4IAdICVAcgFIMc/PFBs5oKADCWpAoQMk+ECiApBgAokOQIIJJDqQ6AEJJpCoQKIPAAAAAAAAAAAOzgeB/5kDS1dD9gAAAABJRU5ErkJggg==",
    animation: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAACKElEQVR4nO3b7U3DMBCHcW8ERmADGIFuwAZlA9iEbsAGMAJsABvQDWADcHk1USOlTWK7sXP2748Uqao/om58F/tykyRJkiRJkiRJkiRJkiRJkiRJkiRJkhTB0fbzULZ5e9B66/vfZa23L5ZtXuxz4nqw/TxW7iGG20OGq0LaLrR5gNu8RKQoQkK5KKHMEWmJkF476BEVJCXUnBC1poeQQKQQKRApRApECpECkUKkQKQQKRApRApECpECkUKkQKQQKRApRApECpECkUKkQKQQKRApKw5IsYne/Oku6vrx7WOz3Wy+x19P9//+D2Cv4j7Ee7zeRa4s+dtHaq2374aePG0M55W2L7NMnkUFcppxgmLXVHfNjOL3aZMxkN9ucjxx8zMs0+U4ctIH9/l1ih7oEJH+jghzmj6QkKGboyYYLscyC+QkU69bJYBO4zF7IG2HXrKDBDDpXXTTGNvNwc7eyMcQIbPeXDQxzvrBzg4k5FPknIEQuchVDCTXnEk0kFzBVA4kay7PmduuHEiOXKpyIKlLj9UD8ai3RdwQBAopFKFCCvjSlooRY0te3+5sFM4soIwZAeE8+JcwyJyHEZWOc1cVGSAhDyzEkQIp7xGPOBb0qspMrsZnr5Yh1uDEimWodYRLHqLGWgte4nB9qbXaJQwnMtZyu87M4OUcVuQBjSDcXByNcO7r6bbVel5JkiRJkiRJkiRJkiRJkiQpzOQX7iWpjnA6L4QAAAAASUVORK5CYII=",
  };
  
  // Create artwork data using data URLs
  export const artworks = [
    {
      id: 1,
      title: "Neon Cityscape",
      category: "landscapes",
      description: "A cyberpunk-inspired pixel art cityscape with neon lights and futuristic architecture.",
      image: "/assets/images/wolk-1.png",
      likes: 124
    },
    {
      id: 2,
      title: "Space Explorer",
      category: "characters",
      description: "A retro-futuristic astronaut character with detailed space suit and helmet reflections.",
      image: "/assets/images/wolk-3.png",
      likes: 89
    },
    {
      id: 3,
      title: "8-Bit Adventure",
      category: "game assets",
      description: "A collection of game assets including character sprites, items, and environment tiles.",
      image: "/assets/images/wolk-2.png",
      likes: 156
    },
    {
      id: 4,
      title: "Digital Dreamscape",
      category: "landscapes",
      description: "An ethereal pixel art landscape featuring surreal elements and vibrant color palette.",
      image: "/assets/images/wolk-6.png",
      likes: 112
    }
  ];