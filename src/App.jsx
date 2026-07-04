import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { Play } from 'lucide-react';
import './App.css';

// Components
import CursorGlow from './components/CursorGlow';
import HUDNav from './components/HUDNav';
import HeroScene from './components/HeroScene';
import PlayerProfile from './components/PlayerProfile';
import Inventory from './components/Inventory';
import Missions from './components/Missions';
import Gallery from './components/Gallery';
import { Achievements, LearningJourney, Connect, Footer } from './components/ExtraSections';

function App() {
  // Smooth scroll initialization with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Immersive visual systems */}
      <CursorGlow />
      <div className="aurora-bg"></div>
      <div className="scanline"></div>

      {/* Floating HUD Navigation */}
      <HUDNav />

      {/* Hero Section */}
      <section id="hero" className="hero-container">
        <div className="hero-canvas-container">
          <HeroScene />
        </div>

        <div className="hero-overlay">
          <motion.h1 
            className="hero-title"
            style={{ fontFamily: 'var(--font-serif)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            Patrini Suryawanshi
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          >
            Digital World Weaver & Game Dev
          </motion.p>
          <motion.div
            className="hero-cta"
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
          >
            <a href="#profile" className="btn-glass">
              <Play size={14} fill="currentColor" />
              <span>ENTER SANDBOX</span>
            </a>
          </motion.div>
        </div>

        <div className="scroll-indicator">
          <span>SCROLL TO BEGIN</span>
          <svg width="12" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Main Sections */}
      <PlayerProfile />
      <Inventory />
      <Missions />
      <Gallery />
      <Achievements />
      <LearningJourney />
      <Connect />
      
      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
