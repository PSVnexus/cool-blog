import React, { useEffect, useState } from 'react';
import { Compass, Shield, Zap } from 'lucide-react';

export default function HUDNav() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [coords, setCoords] = useState({ lat: 47.6062, lng: -122.3321 });
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Track active section
      const sections = ['hero', 'profile', 'inventory', 'missions', 'gallery', 'journey', 'connect'];
      let current = 'hero';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      // Fluctuate coordinates slightly based on mouse
      const wPct = e.clientX / window.innerWidth;
      const hPct = e.clientY / window.innerHeight;
      setCoords({
        lat: 47.6062 + (wPct - 0.5) * 0.05,
        lng: -122.3321 + (hPct - 0.5) * 0.05
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <nav className="hud-nav glass-panel">
      {/* HUD corner decorations for tactical feel */}
      <div className="hud-corner tl"></div>
      <div className="hud-corner tr"></div>
      <div className="hud-corner bl"></div>
      <div className="hud-corner br"></div>

      <div className="hud-logo">
        <Shield className="hud-crosshair" size={16} />
        <span>P. SURYAWANSHI</span>
      </div>

      <ul className="hud-menu">
        <li>
          <a href="#hero" className={activeSection === 'hero' ? 'active' : ''}>
            HERO
          </a>
        </li>
        <li>
          <a href="#profile" className={activeSection === 'profile' ? 'active' : ''}>
            PROFILE
          </a>
        </li>
        <li>
          <a href="#inventory" className={activeSection === 'inventory' ? 'active' : ''}>
            INVENTORY
          </a>
        </li>
        <li>
          <a href="#missions" className={activeSection === 'missions' ? 'active' : ''}>
            MISSIONS
          </a>
        </li>
        <li>
          <a href="#gallery" className={activeSection === 'gallery' ? 'active' : ''}>
            GALLERY
          </a>
        </li>
        <li>
          <a href="#journey" className={activeSection === 'journey' ? 'active' : ''}>
            JOURNEY
          </a>
        </li>
        <li>
          <a href="#connect" className={activeSection === 'connect' ? 'active' : ''}>
            CONNECT
          </a>
        </li>
      </ul>

      <div className="hud-stats">
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8' }}>
          <Compass size={14} style={{ color: 'var(--color-cyan)' }} />
          <span>
            {coords.lat.toFixed(4)}° N / {Math.abs(coords.lng).toFixed(4)}° W
          </span>
        </div>

        <div className="hud-mana-container">
          <div className="hud-mana-label">
            <span>EXP</span>
            <span>{Math.round(scrollProgress)}%</span>
          </div>
          <div className="hud-mana-bar">
            <div 
              className="hud-mana-fill" 
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
