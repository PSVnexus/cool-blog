import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, CheckCircle, Lock } from 'lucide-react';

const achievements = [
  {
    title: 'LUMEN PIONEER',
    requirement: 'Deploy real-time Global Illumination and light bounces across 10 scenes in UE5.',
    reward: '+1,500 XP',
    status: 'UNLOCKED',
    color: 'var(--color-cyan)',
    date: 'OCT 2025'
  },
  {
    title: 'POLY SCULPTOR',
    requirement: 'Assemble, UV-map, and texture a biomechanical asset with >100,000 vertices in Blender.',
    reward: '+1,200 XP',
    status: 'UNLOCKED',
    color: 'var(--color-lavender)',
    date: 'DEC 2025'
  },
  {
    title: 'POINTER CONQUEROR',
    requirement: 'Manage nested pointer networks and virtual hierarchies in game-logic scripting blocks.',
    reward: '+2,000 XP',
    status: 'UNLOCKED',
    color: 'var(--color-emerald)',
    date: 'FEB 2026'
  },
  {
    title: 'AURORA CHRONICLER',
    requirement: 'Expose camera sensor for 15s to freeze polar light waves without chromatic aberrations.',
    reward: '+1,000 XP',
    status: 'UNLOCKED',
    color: 'var(--color-gold)',
    date: 'APR 2026'
  },
  {
    title: 'NEURAL CONVERSATIONIST',
    requirement: 'Interface with AI coding agents to weave interactive floating platforms in three dimensions.',
    reward: '+2,500 XP',
    status: 'LOCKED',
    color: 'var(--color-text-muted)',
    date: 'IN PROGRESS'
  }
];

export default function AchievementsPanel() {
  const [xp, setXp] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;
    
    // Count up animation to 5,700 XP (sum of unlocked achievements)
    let start = 0;
    const end = 5700;
    const duration = 1500; // ms
    const increment = end / (duration / 16); // ~60fps
    
    const countUp = () => {
      start += increment;
      if (start >= end) {
        setXp(end);
      } else {
        setXp(Math.floor(start));
        requestAnimationFrame(countUp);
      }
    };
    
    countUp();
  }, [isInView]);

  return (
    <section className="section" id="achievements" ref={containerRef}>
      <div className="section-title-wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
        <div>
          <span className="section-subtitle">Challenge Dashboard // Trophy Registry</span>
          <h2 className="section-title">Achievements</h2>
        </div>

        {/* XP Scoreboard Card */}
        <div className="glass" style={{
          padding: '1rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          border: '1px solid var(--color-cyan)',
          boxShadow: '0 0 15px var(--color-cyan-glow)'
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-cyan)', letterSpacing: '0.15em' }}>
            TOTAL XP GAINED
          </span>
          <span style={{
            fontSize: '2rem',
            fontWeight: 800,
            fontFamily: 'var(--font-mono)',
            background: 'linear-gradient(135deg, #ffffff, var(--color-cyan))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 12px rgba(34, 211, 238, 0.3)'
          }}>
            {xp.toLocaleString()} XP
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '2rem' }}>
        {achievements.map((ach, i) => {
          const isLocked = ach.status === 'LOCKED';
          return (
            <motion.div
              key={i}
              className="glass"
              style={{
                padding: '1.5rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '2rem',
                opacity: isLocked ? 0.6 : 1,
                borderColor: isLocked ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)'
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: isLocked ? 0.6 : 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Left Column: Trophy Icon & Spec */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: isLocked ? 'rgba(255,255,255,0.02)' : 'rgba(251, 191, 36, 0.05)',
                  border: `1.5px solid ${isLocked ? 'var(--color-text-muted)' : 'var(--color-gold)'}`,
                  boxShadow: isLocked ? 'none' : '0 0 10px rgba(251, 191, 36, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isLocked ? 'var(--color-text-muted)' : 'var(--color-gold)'
                }}>
                  {isLocked ? <Lock size={20} /> : <Trophy size={20} />}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    color: isLocked ? 'var(--color-text-muted)' : '#ffffff',
                    letterSpacing: '0.05em'
                  }}>
                    {ach.title}
                  </h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                    {ach.requirement}
                  </p>
                </div>
              </div>

              {/* Right Column: Reward XP & Status details */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                minWidth: '100px'
              }}>
                <span style={{ 
                  color: isLocked ? 'var(--color-text-muted)' : 'var(--color-emerald)', 
                  fontWeight: 600, 
                  fontSize: '0.9rem' 
                }}>
                  {ach.reward}
                </span>
                <span style={{ 
                  fontSize: '0.7rem', 
                  color: 'var(--color-text-muted)', 
                  marginTop: '0.25rem' 
                }}>
                  {ach.date}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
