import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import WhatsAppFAB from './components/WhatsAppFAB';
import { motion, useScroll, useSpring } from 'framer-motion';
import logo from './assets/branding/logo.webp';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="app">
      <motion.div
        className="progress-bar"
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px', // Thinner for mobile
          background: 'var(--accent-gold)',
          transformOrigin: '0%',
          zIndex: 2000
        }}
      />

      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1rem 1.5rem', // Mobile-first padding
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1500,
        mixBlendMode: 'difference'
      }}>
        <div style={{ 
          display: 'flex',
          alignItems: 'center'
        }}>
          <img 
            src={logo} 
            alt="Atoz Apparel Logo" 
            style={{ 
              height: '2rem',
              width: 'auto',
              objectFit: 'contain'
            }} 
          />
        </div>
        
        {/* Simplified nav for mobile, could add a menu button for more links */}
        <nav style={{ display: 'flex', gap: '1.5rem' }}>
          {['Collections', 'About'].map((item) => (
            <motion.a 
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{ 
                    fontSize: '0.65rem', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.15em',
                    opacity: 0.8
                }}
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </header>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) {
          header { padding: 1.5rem 4rem !important; }
          header div { font-size: 1.5rem !important; }
          nav { gap: 2.5rem !important; }
          nav a { font-size: 0.75rem !important; }
        }
      `}} />

      <main>
        <Hero />
        <section id="collections" style={{ padding: 0 }}>
          <Showcase />
        </section>

        <section id="services" style={{ background: 'var(--bg-black)', color: 'var(--text-white)', padding: '4rem 1.5rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ 
                        fontSize: '0.7rem', 
                        letterSpacing: '0.3em', 
                        textTransform: 'uppercase', 
                        color: 'var(--accent-gold)',
                        display: 'block',
                        marginBottom: '1rem',
                        textAlign: 'center'
                    }}
                >
                    Our Expertise
                </motion.span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', textAlign: 'center', marginBottom: '4rem' }}>
                    Quality <span style={{ fontStyle: 'italic', opacity: 0.6 }}>Redefined</span>
                </h2>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                    gap: '3rem' 
                }}>
                    {[
                        { title: 'Full Sublimation', desc: 'High-vibrancy, all-over printing for modern, complex designs.' },
                        { title: 'Team & Sportswear', desc: 'Durable, breathable jerseys tailored for athletic and faculty events.' },
                        { title: 'Corporate & Formal', desc: 'Professional attire for official ceremonies and staff uniforms.' },
                        { title: 'Event Merchandise', desc: 'Custom solutions for clubs, societies, and large-scale programs.' }
                    ].map((service, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            style={{ borderLeft: '1px solid var(--accent-gold)', paddingLeft: '1.5rem' }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
                            <p style={{ fontSize: '0.9rem', opacity: 0.7, lineHeight: 1.6 }}>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        <section id="about" style={{ 
            background: 'var(--bg-white)', 
            color: 'var(--text-dark)',
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            padding: '6rem 1.5rem'
        }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ 
                        fontSize: '0.7rem', 
                        letterSpacing: '0.3em', 
                        textTransform: 'uppercase', 
                        color: 'var(--accent-gold)',
                        display: 'block',
                        marginBottom: '1rem'
                    }}
                >
                    Our Roots
                </motion.span>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    style={{ fontSize: 'clamp(2.2rem, 10vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}
                >
                    Empowering the <br />
                    Student <span style={{ color: 'var(--accent-gold)' }}>Economy</span>
                </motion.h2>
                <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{ fontSize: 'clamp(0.9rem, 3vw, 1.1rem)', lineHeight: 1.8, opacity: 0.8 }}
                >
                    Founded at USM Kampus Kesihatan, Atoz Apparel bridges the gap between high-quality design and student affordability. 
                    We are more than a brand; we are a platform for student entrepreneurship and a testament to the intersection 
                    of architectural precision and textile fluidity.
                </motion.p>
            </div>
        </section>

        <footer style={{ 
            padding: '4rem 1.5rem', 
            background: 'var(--bg-black)',
            borderTop: '1px solid #1a1a1a',
            textAlign: 'center'
        }}>
            <div style={{ marginBottom: '2rem' }}>
                <img src={logo} alt="Logo" style={{ height: '2.5rem', marginBottom: '1.5rem', opacity: 0.8 }} />
                <p style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '0.5rem' }}>USM Kampus Kesihatan, Kubang Kerian, Kelantan</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '0.5rem' }}>zulhisham306@gmail.com</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>+60 13-614 2605</p>
            </div>
            <p style={{ fontSize: '0.65rem', opacity: 0.3, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                &copy; 2026 ATOZ APPAREL. ALL RIGHTS RESERVED.
            </p>
        </footer>
      </main>

      <WhatsAppFAB />
    </div>
  );
};

export default App;
