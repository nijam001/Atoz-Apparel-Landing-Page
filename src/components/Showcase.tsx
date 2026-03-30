import React from 'react';
import { motion } from 'framer-motion';

import collar from '../assets/showcase/collar.webp';
import crew from '../assets/showcase/crew.webp';
import muslimah from '../assets/showcase/muslimah.webp';
import roundneck from '../assets/showcase/roundneck.webp';
import vneck from '../assets/showcase/vneck.webp';
import windbreaker from '../assets/showcase/windbreaker.webp';

const designs = [
  { id: 1, title: 'Utility Windbreaker', category: 'Outerwear', image: windbreaker, size: 'large' },
  { id: 2, title: 'Muslimah Collection', category: 'Modest Wear', image: muslimah, size: 'medium' },
  { id: 3, title: 'Round Neck Series', category: 'Essentials', image: roundneck, size: 'medium' },
  { id: 4, title: 'V-Neck Classic', category: 'Essentials', image: vneck, size: 'small' },
  { id: 5, title: 'Crew Neck Premium', category: 'Basics', image: crew, size: 'small' },
  { id: 6, title: 'Collar Polo', category: 'Corporate', image: collar, size: 'small' },
];

const Showcase: React.FC = () => {
  return (
    <section className="showcase" style={{ background: 'var(--bg-black)', color: 'var(--text-white)', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <header style={{ marginBottom: '3rem' }}>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            style={{ 
              fontSize: '0.7rem', 
              letterSpacing: '0.3em', 
              textTransform: 'uppercase', 
              color: 'var(--accent-gold)',
              display: 'block',
              marginBottom: '0.75rem'
            }}
          >
            Collections
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontSize: 'clamp(2rem, 8vw, 4rem)', lineHeight: 1.1 }}
          >
            Curated <br />
            <span style={{ fontStyle: 'italic', opacity: 0.6 }}>Excellence</span>
          </motion.h2>
        </header>

        <div className="grid-container" style={{
          display: 'grid',
          // Mobile-first: 1 column
          gridTemplateColumns: '1fr', 
          gap: '1.5rem',
          gridAutoFlow: 'dense'
        }}>
          {/* We'll use a style tag or inline style with window check for larger screens, 
              but CSS Grid with media queries in global.css or a dedicated style tag is cleaner */}
          <style dangerouslySetInnerHTML={{ __html: `
            @media (min-width: 768px) {
              .grid-container {
                grid-template-columns: repeat(2, 1fr) !important;
                gap: 2rem !important;
              }
              .grid-item-large {
                grid-column: span 2 !important;
                grid-row: span 2 !important;
              }
            }
            @media (min-width: 1024px) {
              .grid-container {
                grid-template-columns: repeat(3, 1fr) !important;
              }
            }
          `}} />

          {designs.map((design, idx) => (
            <motion.div
              key={design.id}
              className={design.size === 'large' ? 'grid-item-large' : ''}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              style={{
                position: 'relative',
                overflow: 'hidden',
                aspectRatio: design.size === 'large' ? '4/5' : '3/4',
                cursor: 'pointer'
              }}
              whileHover="hover"
            >
              <motion.img 
                variants={{
                  hover: { scale: 1.05 }
                }}
                transition={{ duration: 0.6 }}
                src={design.image} 
                alt={design.title} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(100%) brightness(0.7)'
                }}
              />
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.5rem',
                  background: 'linear-gradient(to top, rgba(8,8,8,0.9), transparent)'
                }}
              >
                <h3 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.8rem)', marginBottom: '0.2rem' }}>{design.title}</h3>
                <p style={{ 
                  fontSize: '0.7rem', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em',
                  opacity: 0.6 
                }}>{design.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
