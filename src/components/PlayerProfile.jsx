import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Shield, Zap, Sparkles, Sword, Award, Star } from 'lucide-react';

export default function PlayerProfile() {
  const [level, setLevel] = useState(21);
  const [xp, setXp] = useState(65);
  const [showLevelUpText, setShowLevelUpText] = useState(false);

  const stats = [
    { name: 'UNREAL ENGINE 5', val: 90, color: 'var(--color-lavender)' },
    { name: 'BLENDER 3D MODELING', val: 85, color: 'var(--color-peach)' },
    { name: 'CREATIVE PROGRAMMING', val: 92, color: 'var(--color-cyan)' },
    { name: 'LANDSCAPE PHOTOGRAPHY', val: 88, color: 'var(--color-emerald)' },
    { name: 'CREATIVE DESIGN', val: 85, color: 'var(--color-gold)' }
  ];

  const gear = [
    { name: "Compiler's Signet of C++", slot: 'FINGER', rarity: 'legendary', desc: 'Grants compiling speed boost.' },
    { name: "Amulet of Unreal Shaders", slot: 'NECK', rarity: 'epic', desc: 'Adds +30% Emissive Bloom effects.' },
    { name: "Glass Lens of the Golden Hour", slot: 'HANDS', rarity: 'rare', desc: 'Increases light-capture range.' }
  ];

  const handleLevelUp = () => {
    setLevel(prev => prev + 1);
    setXp(0);
    setShowLevelUpText(true);
    setTimeout(() => {
      setShowLevelUpText(false);
      setXp(65);
    }, 2000);
  };

  return (
    <section id="profile">
      <div className="section-header">
        <div className="section-tag">
          <Shield size={14} />
          <span>STATISTICS SHEET</span>
        </div>
        <h2 className="section-title">Player Profile</h2>
      </div>

      <div className="rpg-sheet">
        {/* Left Card: Avatar and Level Up */}
        <motion.div 
          className="profile-avatar-card glass-panel glow-border-lavender"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="hud-corner tl"></div>
          <div className="hud-corner tr"></div>
          <div className="hud-corner bl"></div>
          <div className="hud-corner br"></div>

          <div className="avatar-border">
            <div className="avatar-inner">
              <User size={96} strokeWidth={1} />
            </div>
            <div className="lvl-tag">LVL {level}</div>
          </div>

          <h3 className="profile-name">Patrini Suryawanshi</h3>
          <p className="profile-class">Digital World Builder</p>

          <div className="xp-container">
            <div className="xp-header">
              <span>EXPERIENCE</span>
              <span>{xp} / 100 XP</span>
            </div>
            <div className="xp-bar">
              <motion.div 
                className="xp-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${xp}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>

          <button 
            type="button" 
            className="btn-glass btn-level-up" 
            onClick={handleLevelUp}
            style={{ position: 'relative' }}
          >
            <Sparkles size={16} style={{ color: 'var(--color-gold)' }} />
            <span>LEVEL UP</span>
            
            <AnimatePresence>
              {showLevelUpText && (
                <motion.div 
                  initial={{ opacity: 0, y: -10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -40, scale: 1.2 }}
                  exit={{ opacity: 0, y: -60 }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    color: 'var(--color-gold)',
                    fontWeight: 'bold',
                    textShadow: '0 0 10px rgba(255, 215, 0, 0.8)',
                    fontFamily: 'var(--font-mono)',
                    pointerEvents: 'none'
                  }}
                >
                  LEVEL UP! +1 INT
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>

        {/* Middle Card: Attributes / Stats */}
        <motion.div 
          className="profile-stats-card glass-panel glow-border-cyan"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="hud-corner tl"></div>
          <div className="hud-corner tr"></div>
          <div className="hud-corner bl"></div>
          <div className="hud-corner br"></div>

          <h3 className="gear-title" style={{ color: 'var(--color-cyan)', borderColor: 'rgba(0, 255, 255, 0.2)' }}>
            Attributes & Stats
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {stats.map((s, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-info">
                  <span className="stat-name">{s.name}</span>
                  <span className="stat-val">{s.val} / 100</span>
                </div>
                <div className="stat-bar-track">
                  <motion.div 
                    className="stat-bar-fill"
                    style={{ backgroundColor: s.color, boxShadow: `0 0 10px ${s.color}` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.val}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Card: Equipped Gear and Active Buffs */}
        <motion.div 
          className="profile-gear-card glass-panel glow-border-gold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="hud-corner tl"></div>
          <div className="hud-corner tr"></div>
          <div className="hud-corner bl"></div>
          <div className="hud-corner br"></div>

          <h3 className="gear-title">Equipped Gear</h3>
          <div className="gear-list">
            {gear.map((g, idx) => (
              <div key={idx} className="gear-item">
                <div className={`gear-icon gear-rarity-${g.rarity}`}>
                  {idx === 0 && <Sword size={16} />}
                  {idx === 1 && <Star size={16} />}
                  {idx === 2 && <Award size={16} />}
                </div>
                <div className="gear-details">
                  <span className="gear-name">{g.name}</span>
                  <span className="gear-slot">{g.slot} • {g.rarity.toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>

          <h3 className="buffs-title" style={{ color: 'var(--color-emerald)', borderColor: 'rgba(80, 200, 120, 0.2)' }}>
            Active Buffs
          </h3>
          <div className="buffs-container">
            <div className="buff-tag">
              <Zap size={12} />
              <span>Creative Flow [+15% Passion]</span>
            </div>
            <div className="buff-tag">
              <Zap size={12} />
              <span>Blender Apprentice [+20% Verts]</span>
            </div>
            <div className="buff-tag">
              <Zap size={12} />
              <span>Caffeinated [+30% Speed]</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Card: Lore Ledger */}
        <motion.div 
          className="lore-section glass-panel glow-border-peach"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="hud-corner tl"></div>
          <div className="hud-corner tr"></div>
          <div className="hud-corner bl"></div>
          <div className="hud-corner br"></div>

          <h3 className="lore-title">Lore Book Log</h3>
          <p className="lore-text">
            Born in the quiet zone of code compiling, Patrini Suryawanshi set out on a journey to bridge the gap between abstract computer architectures and cinematic fantasy dreamscapes. Armed with the computational power of C++ and the artistry of Blender, Patrini sculpts interactive environments inside Unreal Engine 5. When not weaving worlds in real-time virtual spaces, they navigate real-world biomes capturing light transitions and landscape geometry through photographic expeditions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
