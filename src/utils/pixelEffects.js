// src/utils/pixelEffects.js
/**
 * Creates a pixelated background effect on a container element
 * @param {HTMLElement} containerElement - The element to apply the effect to
 */
export const createPixelatedBackground = (containerElement) => {
    if (!containerElement) return;
  
    // Clear any existing canvas
    const existingCanvas = containerElement.querySelector('.pixel-background-canvas');
    if (existingCanvas) {
      existingCanvas.remove();
    }
  
    // Create canvas element
    const canvas = document.createElement('canvas');
    canvas.classList.add('pixel-background-canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.opacity = '0.2';
    canvas.style.zIndex = '0';
    canvas.style.pointerEvents = 'none';
  
    // Insert canvas as first child of container
    containerElement.style.position = 'relative';
    containerElement.insertBefore(canvas, containerElement.firstChild);
  
    // Set canvas size
    const resize = () => {
      canvas.width = containerElement.offsetWidth;
      canvas.height = containerElement.offsetHeight;
    };
  
    // Create particles for animation
    const particles = [];
    const gridLines = [];
    
    // Initialize particles
    const initParticles = () => {
      particles.length = 0;
      const numParticles = Math.floor((canvas.width * canvas.height) / 10000) + 10;
      
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 2,
          speedX: Math.random() * 0.5 - 0.25,
          speedY: Math.random() * 0.5 - 0.25,
          opacity: Math.random() * 0.3 + 0.1,
          color: Math.random() > 0.8 ? '#4DEEEA' : '#E8EBC6'
        });
      }
    };
    
    // Initialize grid lines
    const initGridLines = () => {
      gridLines.length = 0;
      const numLines = 8;
      const spacing = canvas.height / (numLines + 1);
      
      for (let i = 0; i < numLines; i++) {
        gridLines.push({
          y: spacing * (i + 1),
          opacity: Math.random() * 0.15 + 0.05,
          speed: Math.random() * 0.2 + 0.1,
          width: Math.random() > 0.7 ? canvas.width : Math.random() * canvas.width * 0.8
        });
      }
    };
  
    // Draw background
    const drawBackground = (ctx) => {
      // Create gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#121212');
      gradient.addColorStop(1, '#1a1a2e');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid pattern
      ctx.fillStyle = '#E8EBC6';
      ctx.globalAlpha = 0.05;
      
      const gridSize = 16;
      for (let x = 0; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
          if (Math.random() < 0.03) {
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    };
    
    // Update and draw particles
    const updateParticles = (ctx) => {
      particles.forEach(particle => {
        // Move particle
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
        
        // Draw particle
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
      });
    };
    
    // Update and draw grid lines
    const updateGridLines = (ctx) => {
      gridLines.forEach(line => {
        line.y += line.speed;
        if (line.y > canvas.height) {
          line.y = 0;
          line.width = Math.random() > 0.7 ? canvas.width : Math.random() * canvas.width * 0.8;
          line.opacity = Math.random() * 0.15 + 0.05;
        }
        
        ctx.fillStyle = '#E8EBC6';
        ctx.globalAlpha = line.opacity;
        ctx.fillRect(canvas.width - line.width, line.y, line.width, 1);
      });
    };
  
    // Initial setup and draw
    resize();
    initParticles();
    initGridLines();
    window.addEventListener('resize', () => {
      resize();
      initParticles();
      initGridLines();
    });
  
    // Animation loop
    const animate = () => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      drawBackground(ctx);
      updateGridLines(ctx);
      updateParticles(ctx);
      
      requestAnimationFrame(animate);
    };
    
    animate();
  };
  
  /**
   * Apply a pixelation effect to an element
   * @param {HTMLElement} element - The element to apply pixelation effect to
   */
  export const applyPixelationEffect = (element) => {
    if (!element) return;
    
    // Add pixel border class for styling
    element.classList.add('pixel-element');
    
    // Create decorative pixels
    const pixelContainer = document.createElement('div');
    pixelContainer.classList.add('pixel-decoration-container');
    pixelContainer.style.position = 'absolute';
    pixelContainer.style.top = '0';
    pixelContainer.style.left = '0';
    pixelContainer.style.width = '100%';
    pixelContainer.style.height = '100%';
    pixelContainer.style.pointerEvents = 'none';
    pixelContainer.style.zIndex = '1';
    pixelContainer.style.overflow = 'hidden';
    
    // Add pixel container to element
    if (element.style.position !== 'absolute' && element.style.position !== 'relative') {
      element.style.position = 'relative';
    }
    element.appendChild(pixelContainer);
    
    // Add random decorative pixels
    const numPixels = Math.floor(element.offsetWidth * element.offsetHeight / 10000);
    for (let i = 0; i < numPixels; i++) {
      const pixel = document.createElement('div');
      pixel.style.position = 'absolute';
      pixel.style.width = '4px';
      pixel.style.height = '4px';
      pixel.style.backgroundColor = '#E8EBC6';
      pixel.style.opacity = '0.2';
      pixel.style.top = `${Math.random() * 100}%`;
      pixel.style.left = `${Math.random() * 100}%`;
      pixelContainer.appendChild(pixel);
    }
  };