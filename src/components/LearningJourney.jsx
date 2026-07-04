import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Compass, Radio } from 'lucide-react';

const milestones = [
  {
    year: '2023',
    title: 'FOUNDATIONS OF CODE',
    subtitle: 'Unlocked Syntax & Logical Spellcasting',
    desc: 'Began the Computer Science quest. Mastered pointer memory systems in C++, algorithm efficiency metrics (O(N) complexities), and procedural programming constructs.',
    icon: BookOpen,
    color: 'var(--color-emerald)',
    glow: 'rgba(52, 211, 153, 0.2)'
  },
  {
    year: '2024',
    title: 'THE 3D MODELING FORGE',
    subtitle: 'Molding Meshes in the Poly Chamber',
    desc: 'Initiated Blender experiments. Learned vertex displacement, UV texturing grids, armature bone weight rigs, and atmospheric shader materials.',
    icon: Compass,
    color: 'var(--color-lavender)',
    glow: 'rgba(192, 132, 252, 0.2)'
  },
  {
    year: '2025',
    title: 'UNREAL ENGINE SPELLCASTING',
    subtitle: 'Weaving High-Fidelity Physics & Lighting',
    desc: 'Stepped into Unreal Engine 5. Programmed interactive game mechanics using Blueprints and C++, generated particles with Niagara VFX, and explored lighting with Lumen.',
    icon: Award,
    color: 'var(--color-cyan)',
    glow: 'rgba(34, 211, 238, 0.2)'
  },
  {
    year: '2026',
    title: 'COLLABORATIVE REALMS',
    subtitle: 'Building Interactive Web Portals & Beyond',
    desc: 'Connecting game worlds and web environments. Creating responsive scenes using React Three Fiber, exploring rendering passes, and developing virtual applications.',
    icon: Radio,
    color: 'var(--color-peach)',
    glow: 'rgba(251, 146, 60, 0.2)'
  }
];

export default function LearningJourney() {
  return (
    <section className="section" id="journey">
      <div className="section-title-wrap">
        <span className="section-subtitle">Chronology Timeline // Progression Vector</span>
        <h2 className="section-title">Learning Journey</h2>
      </div>

      <div style={{ position: 'relative', paddingLeft: '3rem', marginTop: '3rem' }}>
        {/* Glowing vertical timeline line */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '15px',
          width: '2px',
          height: '100%',
          background: 'linear-gradient(to bottom, var(--color-cyan) 0%, var(--color-lavender) 50%, var(--color-peach) 100%)',
          boxShadow: '0 0 10px rgba(34, 211, 238, 0.4)'
        }} />

        {/* Timeline nodes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {milestones.map((ms, i) => {
            const IconComponent = ms.icon;
            return (
              <div key={i} style={{ position: 'relative' }}>
                {/* Timeline node dot */}
                <motion.div
                  style={{
                    position: 'absolute',
                    left: '-47px',
                    top: '8px',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--bg-dark)',
                    border: `2px solid ${ms.color}`,
                    boxShadow: `0 0 10px ${ms.glow}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: ms.color,
                    zIndex: 2
                  }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, delay: i * 0.1 }}
                >
                  <IconComponent size={14} />
                </motion.div>

                {/* Timeline content card */}
                <motion.div
                  className="glass"
                  style={{
                    padding: '2rem',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  whileHover={{
                    borderColor: ms.color,
                    boxShadow: `0 8px 30px ${ms.glow}`
                  }}
                >
                  {/* Subtle corner elements */}
                  <div className="hud-corner hud-corner-tl" style={{ borderColor: ms.color }}></div>
                  <div className="hud-corner hud-corner-tr" style={{ borderColor: ms.color }}></div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <div>
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        color: ms.color,
                        fontWeight: 600,
                        letterSpacing: '0.1em'
                      }}>
                        {ms.subtitle}
                      </span>
                      <h3 style={{ fontSize: '1.4rem', color: '#ffffff', marginTop: '0.25rem' }}>{ms.title}</h3>
                    </div>

                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      opacity: 0.8
                    }}>
                      {ms.year}
                    </span>
                  </div>

                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {ms.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
