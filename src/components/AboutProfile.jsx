import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sword, Eye, BookOpen, Sparkles, Cpu, Award } from 'lucide-react';

export default function AboutProfile() {
  const [hoveredEquip, setHoveredEquip] = useState(null);

  const stats = [
    { name: 'Unreal Engine (Blueprint & C++)', value: 88, level: 8, color: 'var(--color-cyan)' },
    { name: '3D modeling (Blender & Substance)', value: 80, level: 7, color: 'var(--color-lavender)' },
    { name: 'Programming (C++, C#, JavaScript)', value: 92, level: 9, color: 'var(--color-emerald)' },
    { name: 'Creative Design & VFX', value: 78, level: 6, color: 'var(--color-peach)' },
    { name: 'Landscape Photography', value: 85, level: 8, color: 'var(--color-gold)' }
  ];

  const equipment = [
    {
      id: 'weapon',
      name: 'Unreal Engine 5.4',
      type: 'Weapon (Main Hand)',
      rarity: 'Legendary',
      rarityColor: 'var(--color-cyan)',
      desc: 'Forges realities out of thin air. Grants +40 World Weaver ability and unlocks real-time rendering spells.',
      icon: Sword
    },
    {
      id: 'shield',
      name: 'Blender 4.2',
      type: 'Shield (Off Hand)',
      rarity: 'Epic',
      rarityColor: 'var(--color-lavender)',
      desc: 'Molds the digital ether into physical matter. Infuses renders with stylized meshes and materials (+30 Poly Sculpting).',
      icon: Shield
    },
    {
      id: 'accessory',
      name: 'Canon DSLR & Lenses',
      type: 'Relic (Accessory)',
      rarity: 'Rare',
      rarityColor: 'var(--color-gold)',
      desc: 'Captures and stores streams of light. Unlocks Landscape Photography chronicles (+25 Light Exposure).',
      icon: Eye
    },
    {
      id: 'tome',
      name: 'VS Code & Git Codex',
      type: 'Grimoire (Relic)',
      rarity: 'Common',
      rarityColor: 'var(--color-text-secondary)',
      desc: 'Translates thoughts into logic execution pipelines. Optimizes build memory and system configurations.',
      icon: BookOpen
    }
  ];

  return (
    <section className="section" id="about">
      <div className="section-title-wrap">
        <span className="section-subtitle">Character Profile // Identity Archive</span>
        <h2 className="section-title">Player Profile</h2>
      </div>

      <div className="profile-grid">
        {/* Left Column: Character Sheet Avatar & Stats */}
        <motion.div 
          className="glass"
          style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Tactical HUD accents */}
          <div className="hud-corner hud-corner-tl"></div>
          <div className="hud-corner hud-corner-tr"></div>
          <div className="hud-corner hud-corner-bl"></div>
          <div className="hud-corner hud-corner-br"></div>

          {/* Character Avatar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '140px',
              height: '140px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--color-lavender-glow) 0%, rgba(5,5,18,0.8) 100%)',
              border: '2px solid var(--color-lavender)',
              boxShadow: '0 0 20px var(--color-lavender-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              marginBottom: '1rem',
              overflow: 'hidden'
            }}>
              {/* Dynamic decorative spinning ring */}
              <motion.div 
                style={{
                  position: 'absolute',
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  border: '1px dashed var(--color-cyan)',
                  opacity: 0.6
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
              <Sparkles size={48} color="var(--color-lavender)" />
            </div>

            <h3 style={{ fontSize: '1.4rem', color: '#ffffff', marginBottom: '0.25rem' }}>Patrini Suryawanshi</h3>
            <span style={{ 
              fontFamily: 'var(--font-mono)', 
              color: 'var(--color-cyan)', 
              fontSize: '0.8rem',
              letterSpacing: '0.1em'
            }}>
              CLASS: DIGITAL WORLD WEAVER
            </span>
          </div>

          {/* Level Progress Bar */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
              <span>LVL 21 (CS Student)</span>
              <span>14,850 / 20,000 XP</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
              <motion.div 
                style={{ height: '100%', background: 'linear-gradient(90deg, var(--color-lavender), var(--color-cyan))' }}
                initial={{ width: 0 }}
                whileInView={{ width: '74.25%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Detailed RPG Attributes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Cpu size={16} /> GUILD</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>Computer Science</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={16} /> SPECIALIZATION</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>3D &amp; Unreal Engine</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Sparkles size={16} /> BIOME SPELL</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>Procedural Foliage</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Stat Allocations & Equipped Gear */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Stat Sliders */}
          <motion.div 
            className="glass"
            style={{ padding: '2rem' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Cpu size={18} color="var(--color-cyan)" /> STAT SPECS
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {stats.map((stat, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--color-text-primary)' }}>{stat.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: stat.color }}>LVL {stat.level} ({stat.value}%)</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                    <motion.div 
                      style={{ height: '100%', backgroundColor: stat.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Equipped Inventory slots */}
          <motion.div 
            className="glass"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sword size={18} color="var(--color-lavender)" /> EQUIPPED GEAR
            </h3>

            {/* Inventory Slots Row */}
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {equipment.map((item) => {
                const IconComponent = item.icon;
                const isSelected = hoveredEquip?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredEquip(item)}
                    onMouseLeave={() => setHoveredEquip(null)}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '12px',
                      background: 'rgba(10, 10, 30, 0.6)',
                      border: `1.5px solid ${isSelected ? item.rarityColor : 'rgba(255,255,255,0.1)'}`,
                      boxShadow: isSelected ? `0 0 15px ${item.rarityColor}40` : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                  >
                    <IconComponent size={24} color={isSelected ? item.rarityColor : '#ffffff'} />
                  </div>
                );
              })}
            </div>

            {/* Equipment Stats / Tooltip box */}
            <div style={{
              minHeight: '110px',
              padding: '1.25rem',
              borderRadius: '12px',
              background: 'rgba(5, 5, 18, 0.4)',
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              {hoveredEquip ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{hoveredEquip.name}</span>
                    <span style={{ 
                      fontFamily: 'var(--font-mono)', 
                      fontSize: '0.7rem', 
                      color: hoveredEquip.rarityColor,
                      border: `1px solid ${hoveredEquip.rarityColor}`,
                      padding: '0.1rem 0.4rem',
                      borderRadius: '4px',
                      textTransform: 'uppercase'
                    }}>
                      {hoveredEquip.rarity}
                    </span>
                  </div>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', display: 'block', marginBottom: '0.5rem' }}>
                    {hoveredEquip.type}
                  </span>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', lineHeight: '1.4' }}>
                    {hoveredEquip.desc}
                  </p>
                </div>
              ) : (
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  Hover over equipment slots to view active item properties.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
