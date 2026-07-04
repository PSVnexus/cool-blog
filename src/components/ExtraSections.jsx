import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Compass, Mail, FileText, Globe } from 'lucide-react';

/* ==========================================================================
   Achievements Component
   ========================================================================== */
export function Achievements() {
  const achievements = [
    {
      title: 'Shader Alchemist',
      desc: 'Compiled custom GLSL vertex shader for grass swaying and lake reflections.',
      rarity: 'gold'
    },
    {
      title: 'World Weaver',
      desc: 'Constructed an entire open-world island biome inside Unreal Engine 5.',
      rarity: 'lavender'
    },
    {
      title: 'Blender Master',
      desc: 'Sculpted 100+ low-poly mechanical foliage and organic biome meshes.',
      rarity: 'cyan'
    },
    {
      title: 'Code Summoner',
      desc: 'Deployed a full-scale web application overlay inspired by tactical HUD dashboards.',
      rarity: 'emerald'
    }
  ];

  return (
    <div id="achievements" style={{ width: '100%', maxWidth: '1200px', margin: '80px auto 0' }}>
      <div className="section-header">
        <div className="section-tag">
          <Award size={14} style={{ color: 'var(--color-gold)' }} />
          <span>ACCOLADES SHEET</span>
        </div>
        <h2 className="section-title">Achievements</h2>
      </div>

      <div className="achievements-grid">
        {achievements.map((a, idx) => (
          <motion.div
            key={idx}
            className="achievement-card glass-panel"
            style={{ borderColor: `var(--color-${a.rarity})` }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            {/* Corners */}
            <div className="hud-corner tl" style={{ borderColor: `var(--color-${a.rarity})` }}></div>
            <div className="hud-corner tr" style={{ borderColor: `var(--color-${a.rarity})` }}></div>
            <div className="hud-corner bl" style={{ borderColor: `var(--color-${a.rarity})` }}></div>
            <div className="hud-corner br" style={{ borderColor: `var(--color-${a.rarity})` }}></div>

            <div className="achievement-icon-wrapper" style={{ 
              borderColor: `var(--color-${a.rarity})`, 
              color: `var(--color-${a.rarity})`,
              boxShadow: `0 0 10px var(--color-${a.rarity})`
            }}>
              <Star size={20} fill={a.rarity === 'gold' ? 'currentColor' : 'none'} />
            </div>
            
            <div className="achievement-info">
              <span className="achievement-title">{a.title}</span>
              <span className="achievement-desc">{a.desc}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   Learning Journey (Quest Timeline)
   ========================================================================== */
export function LearningJourney() {
  const quests = [
    {
      date: '2023 // QUEST BEGINS',
      title: 'Tutorial Zone: Fundamentals',
      desc: 'Graduated high school and initiated code training. Mastered software fundamentals in Python, C++, and basic computational layouts.'
    },
    {
      date: '2024 // LEVEL UP',
      title: 'Initiation Quest: CS Academics',
      desc: 'Entered University to pursue Computer Science. Discovered the math of coordinates, matrices, and low-level system design interfaces.'
    },
    {
      date: '2025 // PROFESSION CHOICE',
      title: 'Blender & Shaders Expedition',
      desc: 'Expanded attributes into visual graphics. Mastered Blender 3D, creating foliage systems, dynamic lighting setups, and real-time vertex shaders.'
    },
    {
      date: '2026 // END GAME RAID',
      title: 'Main Quest: Unreal World Building',
      desc: 'Diving deep into Unreal Engine 5, building server-side networking pipelines, procedural landscaping, and architectural visualizers.'
    }
  ];

  return (
    <section id="journey">
      <div className="section-header">
        <div className="section-tag">
          <Compass size={14} style={{ color: 'var(--color-cyan)' }} />
          <span>QUEST TIMELINE LOG</span>
        </div>
        <h2 className="section-title">Learning Journey</h2>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        {quests.map((q, idx) => (
          <div key={idx} className="timeline-node">
            <div className="timeline-dot"></div>
            <motion.div 
              className="timeline-card-wrapper"
              initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={`timeline-card glass-panel ${idx % 2 === 0 ? 'glow-border-cyan' : 'glow-border-lavender'}`}>
                {/* HUD Corners */}
                <div className="hud-corner tl"></div>
                <div className="hud-corner tr"></div>
                <div className="hud-corner bl"></div>
                <div className="hud-corner br"></div>

                <span className="timeline-date">{q.date}</span>
                <h3 className="timeline-quest-title">{q.title}</h3>
                <p className="timeline-desc">{q.desc}</p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   Connect Portals Component
   ========================================================================== */
export function Connect() {
  const portals = [
    {
      name: 'LinkedIn',
      label: 'Professional Network',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect width="4" height="12" x="2" y="9"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
      link: 'https://linkedin.com',
      color: 'glow-border-cyan'
    },
    {
      name: 'GitHub',
      label: 'Code Ledger',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
          <path d="M9 18c-4.51 2-5-2-7-2"/>
        </svg>
      ),
      link: 'https://github.com',
      color: 'glow-border-lavender'
    },
    {
      name: 'Instagram',
      label: 'Photo Log',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      ),
      link: 'https://instagram.com',
      color: 'glow-border-emerald'
    },
    {
      name: 'Email Portal',
      label: 'Direct Transmission',
      icon: <Mail size={24} />,
      link: 'mailto:patrini@example.com',
      color: 'glow-border-peach'
    },
    {
      name: 'Resume File',
      label: 'Character Sheet Download',
      icon: <FileText size={24} />,
      link: '#',
      color: 'glow-border-gold'
    }
  ];

  return (
    <section id="connect">
      <div className="section-header">
        <div className="section-tag">
          <Globe size={14} style={{ color: 'var(--color-peach)' }} />
          <span>PORTAL COUPLING</span>
        </div>
        <h2 className="section-title">Connect</h2>
      </div>

      <div className="portal-grid">
        {portals.map((p, idx) => (
          <motion.a
            key={idx}
            href={p.link}
            target={p.name !== 'Email Portal' && p.link !== '#' ? '_blank' : undefined}
            rel="noopener noreferrer"
            className={`portal-card glass-panel ${p.color}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            {/* Corners */}
            <div className="hud-corner tl"></div>
            <div className="hud-corner tr"></div>
            <div className="hud-corner bl"></div>
            <div className="hud-corner br"></div>

            <div className="portal-icon">
              {p.icon}
            </div>

            <span className="portal-name">{p.name}</span>
            <span className="portal-label">{p.label}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   Footer Component
   ========================================================================== */
export function Footer() {
  return (
    <footer className="footer-hud">
      <div>
        <span>CLIENT STATUS: </span>
        <span className="footer-text-glow">STABLE</span>
        <span> // BUILD v1.2.6-BETA</span>
      </div>
      <div>
        <span>© 2026 Patrini Suryawanshi. ALL GAME WORLDS SAVED.</span>
      </div>
    </footer>
  );
}
