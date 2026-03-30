import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const frameCount = 60; 

  // Preload images and maintain order
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Using reliable IDs and slightly smaller size for faster loading in demo
      img.src = `https://picsum.photos/id/${10 + i}/800/1200`; 
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setIsLoaded(true);
        }
      };
      loadedImages[i-1] = img; // Ensure specific index
    }
    setImages(loadedImages);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  const drawImage = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !images[index]) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const img = images[index];
    if (img.complete) { // Only draw if loaded
        context.clearRect(0, 0, canvas.width, canvas.height);
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShiftX = (canvas.width - img.width * ratio) / 2;
        const centerShiftY = (canvas.height - img.height * ratio) / 2;
        context.drawImage(img, 0, 0, img.width, img.height,
            centerShiftX, centerShiftY, img.width * ratio, img.height * ratio);
    }
  }, [images]);

  // Handle scroll updates
  useMotionValueEvent(frameIndex, "change", (latest) => {
    drawImage(Math.floor(latest));
  });

  // Initial draw and redraw when images are ready
  useEffect(() => {
    if (images.length > 0) {
        // Draw the first frame as soon as possible
        const timer = setInterval(() => {
            if (images[0].complete) {
                drawImage(0);
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }
  }, [images, drawImage]);

  useEffect(() => {
      const handleResize = () => {
          if (canvasRef.current) {
              const dpr = window.devicePixelRatio || 1;
              canvasRef.current.width = window.innerWidth * dpr;
              canvasRef.current.height = window.innerHeight * dpr;
              canvasRef.current.style.width = `${window.innerWidth}px`;
              canvasRef.current.style.height = `${window.innerHeight}px`;
              const context = canvasRef.current.getContext('2d');
              context?.scale(dpr, dpr);
              // Redraw current frame on resize
              drawImage(Math.floor(frameIndex.get()));
          }
      };
      window.addEventListener('resize', handleResize);
      handleResize();
      return () => window.removeEventListener('resize', handleResize);
  }, [drawImage, frameIndex]);

  return (
    <div ref={containerRef} className="hero-container" style={{ height: '300vh', position: 'relative' }}>
      <div className="sticky-canvas-wrapper" style={{ 
        position: 'sticky', 
        top: 0, 
        height: '100vh', 
        width: '100%', 
        overflow: 'hidden',
        background: '#080808'
      }}>
        <canvas 
          ref={canvasRef} 
          style={{ 
            display: 'block',
            opacity: isLoaded ? 1 : 0.5,
            transition: 'opacity 1s ease'
          }} 
        />
        
        {/* Loading Indicator */}
        {!isLoaded && (
          <div style={{
            position: 'absolute',
            bottom: '2rem',
            left: '2rem',
            color: 'var(--accent-gold)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em'
          }}>
            LOADING SEQUENCE...
          </div>
        )}

        <div className="hero-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'radial-gradient(circle at center, transparent 0%, rgba(8,8,8,0.4) 100%)',
          textAlign: 'center',
          padding: '1rem',
          pointerEvents: 'none' // Allow scrolling through the overlay
        }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ 
              fontSize: 'clamp(2.5rem, 15vw, 6rem)', 
              color: 'var(--text-white)',
              marginBottom: '0.5rem',
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              textShadow: '0 4px 12px rgba(0,0,0,0.5)'
            }}
          >
            ATOZ <br /> APPAREL
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{ 
              fontSize: 'clamp(0.7rem, 3vw, 1.2rem)', 
              letterSpacing: '0.3em', 
              textTransform: 'uppercase',
              color: 'var(--accent-gold)'
            }}
          >
            The Art of Material
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
