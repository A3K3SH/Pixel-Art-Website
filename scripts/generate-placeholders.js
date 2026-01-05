// This script uses Node.js Canvas to generate pixel art placeholders
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// Define the image output directory
const outputDir = path.join(__dirname, '../public/assets/images');

// Check if directory exists, create if not
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Function to generate a pixel art image
function generatePixelArt(filename, width, height, options = {}) {
  const {
    bgColor = '#252525',
    palette = ['#E8EBC6', '#babd8d', '#77787b', '#474744'],
    pixelSize = 8,
    type = 'abstract'
  } = options;
  
  // Create canvas
  const canvas = createCanvas(width, height);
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
  
  // Save the image
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outputDir, filename), buffer);
  
  console.log(`Generated ${filename}`);
}

// Generate abstract pixel art
function generateAbstract(ctx, width, height, pixelSize, palette) {
  for (let x = 0; x < width; x += pixelSize) {
    for (let y = 0; y < height; y += pixelSize) {
      if (Math.random() > 0.7) {
        ctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
        ctx.fillRect(x, y, pixelSize, pixelSize);
      }
    }
  }
}

// Generate a cityscape
function generateCityscape(ctx, width, height, pixelSize, palette) {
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
}

// Generate a character
function generateCharacter(ctx, width, height, pixelSize, palette) {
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
}

// Generate a landscape
function generateLandscape(ctx, width, height, pixelSize, palette) {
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
}

// Generate UI elements
function generateUi(ctx, width, height, pixelSize, palette) {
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
}

// Generate animation frame
function generateAnimationFrame(ctx, width, height, pixelSize, palette) {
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
}

// Generate different placeholder images
const images = [
  { filename: 'neon-cityscape.png', width: 640, height: 480, options: { type: 'cityscape' } },
  { filename: 'space-explorer.png', width: 400, height: 400, options: { type: 'character' } },
  { filename: '8bit-adventure.png', width: 480, height: 320, options: { type: 'landscape' } },
  { filename: 'pixel-rain.png', width: 500, height: 500, options: { type: 'animation' } },
  { filename: 'desert-outpost.png', width: 640, height: 360, options: { type: 'landscape', palette: ['#E8EBC6', '#d4aa70', '#b25d25', '#66545e'] } },
  { filename: 'mecha-warrior.png', width: 400, height: 480, options: { type: 'character', palette: ['#a7c5eb', '#709fb0', '#726a95', '#351f39'] } },
  { filename: 'arcade-cabinet.png', width: 300, height: 400, options: { type: 'ui' } },
  { filename: 'forest-temple.png', width: 640, height: 360, options: { type: 'landscape', palette: ['#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff'] } },
  { filename: 'retro-ui-kit.png', width: 480, height: 320, options: { type: 'ui' } },
  { filename: 'cyber-ninja.png', width: 400, height: 400, options: { type: 'character', palette: ['#ffc6ff', '#bdb2ff', '#a0c4ff', '#090d16'] } }
];

// Generate all images
images.forEach(img => {
  generatePixelArt(img.filename, img.width, img.height, img.options);
});

console.log('All placeholder images generated successfully!');