import React from 'react';
import { motion } from 'framer-motion';

const relics = [
  {
    name: 'Unreal Engine Core',
    rarity: 'Legendary',
    color: 'var(--color-cyan)',
    glow: 'rgba(34, 211, 238, 0.4)',
    type: 'Active Spell',
    power: 'Power: 92/100',
    lore: 'Weaves physics, animation rigs, and Blueprints to render real-time digital ecosystems.',
    stats: ['Blueprints & C++', 'Niagara VFX', 'Landscape & Foliage', 'Physics Simulation']
  },
  {
    name: 'Blender Artificer',
    rarity: 'Epic',
    color: 'var(--color-lavender)',
    glow: 'rgba(192, 132, 252, 0.4)',
    type: 'Creation Tool',
    power: 'Power: 86/100',
    lore: 'Shapes raw coordinates into high-fidelity meshes, texturing them with procedural nodes.',
    stats: ['Subdivision Modeling', 'Cycles Render Engine', 'Procedural Shading', 'UV Mapping']
  },
  {
    name: 'Systems Runestone',
    rarity: 'Rare',
    color: 'var(--color-emerald)',
    glow: 'rgba(52, 211, 153, 0.4)',
    type: 'Core Inscription',
    power: 'Power: 90/100',
    lore: 'Imbues structural components with low-latency execution pipelines using C++ and C#.',
    stats: ['Pointer Arithmetic', 'OOP Design Patterns', 'Memory Management', 'Data Structures']
  },
  {
    name: 'Vessel of the Web',
    rarity: 'Rare',
    color: 'var(--color-emerald)',
    glow: 'rgba(52, 211, 153, 0.4)',
    type: 'Active Spell',
    power: 'Power: 84/100',
    lore: 'Creates floating HUD interfaces and smooth-scrolling visual chambers using modern React engines.',
    stats: ['React & Javascript', 'Three.js (WebGL)', 'CSS Animations', 'API Integrations']
  },
  {
    name: 'Chrono-Lens Relic',
    rarity: 'Epic',
    color: 'var(--color-gold)',
    glow: 'rgba(251, 191, 36, 0.4)',
    type: 'Perception Relic',
    power: 'Power: 88/100',
    lore: 'Captures and isolates fragments of time, storing light and atmospheric layouts.',
    stats: ['Aperture Mastery', 'Composition Design', 'Lightroom Processing', 'Color Grading']
  },
  {
    name: 'Atmospheric Aegis',
    rarity: 'Epic',
    color: 'var(--color-peach)',
    glow: 'rgba(251, 146, 60, 0.4)',
    type: 'Enchantment',
    power: 'Power: 80/100',
    lore: 'Manipulates volumetric fog, direct sunlight rays, and cloud densities to create fantasy scenes.',
    stats: ['Lumen Lighting', 'Volumetric Fog', 'Post Processing', 'Color Grading']
  }
];

// Interactive Tilt Card Component
function RelicCard({ relic, index }) {
  const cardRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position inside element
    const y = e.clientY - rect.top;  // y position inside element
    
    // Normalize coordinates around center (from -0.5 to 0.5)
    const normalizedX = (x / rect.width) - 0.5;
    const normalizedY = (y / rect.height) - 0.5;
    
    // Calculate rotation angles (max 15 degrees)
    const rotateX = -normalizedY * 20;
    const rotateY = normalizedX * 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass"
      style={{
        padding: '2rem',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.15s ease-out, border-color 0.4s',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '340px',
        position: 'relative'
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        borderColor: relic.color,
        boxShadow: `0 12px 40px ${relic.glow}`
      }}
    >
      {/* Background soft glow within card */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '80%',
        height: '80%',
        background: `radial-gradient(circle, ${relic.glow} 0%, transparent 60%)`,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.4
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Top Header Card info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '0.7rem', 
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase'
          }}>
            {relic.type}
          </span>
          <span style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '0.7rem', 
            fontWeight: 700,
            color: relic.color,
            border: `1.2px solid ${relic.color}`,
            padding: '0.1rem 0.4rem',
            borderRadius: '4px',
            textTransform: 'uppercase'
          }}>
            {relic.rarity}
          </span>
        </div>

        {/* Title */}
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', color: '#ffffff' }}>{relic.name}</h3>
        
        {/* Power Index */}
        <div style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '0.8rem', 
          color: relic.color,
          marginBottom: '1rem'
        }}>
          {relic.power}
        </div>
        
        {/* Lore / Desc */}
        <p style={{ 
          color: 'var(--color-text-secondary)', 
          fontSize: '0.85rem', 
          lineHeight: '1.5',
          marginBottom: '1.5rem',
          fontStyle: 'italic'
        }}>
          "{relic.lore}"
        </p>
      </div>

      {/* Stats list */}
      <div style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem' }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {relic.stats.map((stat, i) => (
            <li key={i} style={{ 
              fontSize: '0.75rem', 
              color: 'var(--color-text-primary)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              fontFamily: 'var(--font-mono)'
            }}>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: relic.color }}></span>
              {stat}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function SkillsRelics() {
  return (
    <section className="section" id="skills">
      <div className="section-title-wrap">
        <span className="section-subtitle">Collectible Attributes // Inventory Matrix</span>
        <h2 className="section-title">Relic Deck</h2>
      </div>

      <div className="relics-grid">
        {relics.map((relic, i) => (
          <RelicCard key={i} relic={relic} index={i} />
        ))}
      </div>
    </section>
  );
}
