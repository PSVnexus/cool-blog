import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle2, CircleDot, Info, Terminal } from 'lucide-react';

const missions = [
  {
    code: 'MSN-08',
    title: 'procedur_world',
    desc: 'Procedural landscape and foliage generator in Unreal Engine 5. Synthesizes low-poly terrain cells, height-based textures, and sways organic geometry dynamically using custom vertex offset noise.',
    status: 'COMPLETED',
    statusColor: 'var(--color-emerald)',
    difficulty: 'HARD',
    diffColor: 'var(--color-peach)',
    xp: '5,000 XP',
    tech: ['Unreal Engine 5', 'C++', 'Niagara VFX', 'Math Noise'],
    link: '#'
  },
  {
    code: 'MSN-12',
    title: 'project_chameleon',
    desc: 'Action game mechanics exploring biomechanical movements. Uses rigidbodies, procedural animation, and custom Blender armature assemblies to simulate responsive chameleon locomotion and physical grappling interactions.',
    status: 'IN PROGRESS',
    statusColor: 'var(--color-peach)',
    difficulty: 'INSANE',
    diffColor: 'red',
    xp: '8,000 XP',
    tech: ['Unity', 'C#', 'Blender 4.2', 'Physics Engine'],
    link: '#'
  },
  {
    code: 'MSN-04',
    title: 'lens_adventure',
    desc: 'Landscape photography portfolio chronicles. Examines atmospheric lighting, sunrise exposure curves, dynamic range grading, and the composition of serene mountain and forest biomes.',
    status: 'COMPLETED',
    statusColor: 'var(--color-emerald)',
    difficulty: 'MEDIUM',
    diffColor: 'var(--color-gold)',
    xp: '3,000 XP',
    tech: ['Canon Optics', 'Lightroom Classic', 'Atmospheric Exposure', 'Color Grading'],
    link: '#'
  },
  {
    code: 'MSN-21',
    title: 'dreamcore_portal',
    desc: 'Soft surrealism responsive portfolio engine (this site). Leverages React Three Fiber, customized fragment shaders, smooth Lenis scrolling, and GSAP scroll-triggered layout transitions.',
    status: 'ACTIVE',
    statusColor: 'var(--color-cyan)',
    difficulty: 'LEGENDARY',
    diffColor: 'var(--color-lavender)',
    xp: '10,000 XP',
    tech: ['React Three Fiber', 'Three.js', 'GSAP', 'Lenis Scroll'],
    link: '#'
  }
];

export default function ProjectsMissions() {
  return (
    <section className="section" id="projects">
      <div className="section-title-wrap">
        <span className="section-subtitle">Tactical HUD // Operational Objectives</span>
        <h2 className="section-title">Active Missions</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        {missions.map((mission, i) => (
          <motion.div
            key={i}
            className="glass"
            style={{
              position: 'relative',
              padding: '2.5rem',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: '1fr 3fr 1.2fr',
              gap: '2rem',
              alignItems: 'center'
            }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{
              borderColor: 'rgba(34, 211, 238, 0.25)',
              boxShadow: '0 8px 32px 0 rgba(34, 211, 238, 0.05)'
            }}
          >
            {/* Tactical HUD Corner brackets */}
            <div className="hud-corner hud-corner-tl"></div>
            <div className="hud-corner hud-corner-tr"></div>
            <div className="hud-corner hud-corner-bl"></div>
            <div className="hud-corner hud-corner-br"></div>

            {/* Left column: Mission Code & Index */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderRight: '1px solid rgba(255,255,255,0.08)',
              paddingRight: '1.5rem',
              height: '100%'
            }}>
              <span style={{ 
                fontFamily: 'var(--font-mono)', 
                color: 'var(--color-text-muted)', 
                fontSize: '0.8rem',
                marginBottom: '0.25rem'
              }}>
                OBJECTIVE ID
              </span>
              <span style={{ 
                fontFamily: 'var(--font-mono)', 
                fontSize: '1.8rem', 
                fontWeight: 700,
                color: 'var(--color-cyan)',
                textShadow: '0 0 10px rgba(34, 211, 238, 0.2)'
              }}>
                {mission.code}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                {mission.status === 'COMPLETED' ? (
                  <CheckCircle2 size={14} color="var(--color-emerald)" />
                ) : (
                  <CircleDot size={14} color={mission.statusColor} className="pulse-glow" />
                )}
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: mission.statusColor,
                  fontWeight: 600
                }}>
                  {mission.status}
                </span>
              </div>
            </div>

            {/* Center column: Description, Title and Tech */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.6rem', color: '#ffffff' }}>Mission: {mission.title}</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: mission.diffColor,
                    border: `1.2px solid ${mission.diffColor}`,
                    padding: '0.1rem 0.5rem',
                    borderRadius: '4px'
                  }}>
                    DIFFICULTY: {mission.difficulty}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--color-gold)',
                    border: `1.2px solid var(--color-gold)`,
                    padding: '0.1rem 0.5rem',
                    borderRadius: '4px'
                  }}>
                    REWARD: {mission.xp}
                  </span>
                </div>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                {mission.desc}
              </p>
              {/* Tech Tags */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                {mission.tech.map((tag, j) => (
                  <span key={j} style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    color: 'var(--color-text-secondary)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right column: Action Buttons */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              alignItems: 'stretch',
              justifyContent: 'center',
              height: '100%',
              borderLeft: '1px solid rgba(255,255,255,0.08)',
              paddingLeft: '1.5rem'
            }}>
              <a href={mission.link} className="btn-hud" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                <Play size={12} fill="currentColor" />
                <span>START MSN</span>
              </a>
              <button className="btn-hud btn-hud-gold" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                <Terminal size={12} />
                <span>INTEL DATA</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
