import React, { useEffect, useState } from 'react';

export default function Navbar({ activeSection }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    // Game-like HUD Clock updating in real-time
    const updateHUDClock = () => {
      const date = new Date();
      const hrs = String(date.getHours()).padStart(2, '0');
      const mins = String(date.getMinutes()).padStart(2, '0');
      const secs = String(date.getSeconds()).padStart(2, '0');
      setTime(`${hrs}:${mins}:${secs}`);
    };
    updateHUDClock();
    const interval = setInterval(updateHUDClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Start' },
    { id: 'about', label: 'Profile' },
    { id: 'skills', label: 'Relics' },
    { id: 'projects', label: 'Missions' },
    { id: 'photography', label: 'Gallery' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'journey', label: 'Timeline' },
    { id: 'connect', label: 'Connect' }
  ];

  return (
    <>
      {/* Top Header Tactical HUD Bar */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        padding: '1.25rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(to bottom, rgba(5,5,18,0.8) 0%, transparent 100%)',
        pointerEvents: 'none'
      }}>
        {/* Left Side Logo Vibe */}
        <div style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="pulse-indicator"></span>
          <span style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '0.8rem', 
            fontWeight: 700, 
            letterSpacing: '0.2em',
            color: '#ffffff'
          }}>
            PATRINI.SYS // V1.0.4
          </span>
        </div>

        {/* Right Side Clock/Status */}
        <div style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '0.8rem', 
          color: 'var(--color-cyan)',
          letterSpacing: '0.15em',
          textShadow: '0 0 8px rgba(34, 211, 238, 0.4)'
        }}>
          SYS_TIME: <span style={{ color: '#ffffff' }}>{time}</span> | RUNTIME: <span style={{ color: 'var(--color-emerald)' }}>STABLE</span>
        </div>
      </header>

      {/* Floating Navigation Menu */}
      <nav className="floating-nav">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById(item.id);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
