import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Sparkles, Terminal, Code, Cpu, Eye, GitBranch, Layers, Box, Check } from 'lucide-react';

export default function Inventory() {
  const skills = [
    {
      id: 'ue',
      name: 'Unreal Engine 5',
      rarity: 'legendary',
      icon: <Layers />,
      stats: { mastery: '90%', activeTime: '3.5 yrs', damage: 'High (Visuals)' },
      desc: 'The ultimate engine of creation. Utilized to build immersive landscape environments, node-based blueprints, and compute-shader material systems.',
      lore: 'Forged in the fires of real-time rendering. Allows the wearer to invoke high-fidelity visual simulations.'
    },
    {
      id: 'cpp',
      name: 'C++ Core Engine',
      rarity: 'legendary',
      icon: <Terminal />,
      stats: { mastery: '92%', activeTime: '4.0 yrs', performance: 'Maximum' },
      desc: 'Low-level software development core. Used for memory management, object-oriented custom systems, and engine integrations.',
      lore: 'Crafted from memory registers. Empowers the wielder to execute algorithms at extreme speeds.'
    },
    {
      id: 'blender',
      name: 'Blender 3D',
      rarity: 'epic',
      icon: <Box />,
      stats: { mastery: '85%', activeTime: '3.0 yrs', polygons: 'Millions' },
      desc: '3D modelling and sculpting tool. Specialized in creating architectural low-poly islands, foliage assets, texturing, and hard-surface models.',
      lore: 'Sculpted from virtual clay. Grants the ability to shape mesh geometry out of thin air.'
    },
    {
      id: 'react',
      name: 'React & ThreeJS',
      rarity: 'epic',
      icon: <Code />,
      stats: { mastery: '88%', activeTime: '2.5 yrs', responsive: 'True' },
      desc: 'Modern web tech stack. Used to assemble reactive glassmorphic UI components, integrated shaders, and 3D web portals.',
      lore: 'Spun from reactive fibers. Projects interactive portals into the world wide net.'
    },
    {
      id: 'python',
      name: 'Python Scripter',
      rarity: 'rare',
      icon: <Cpu />,
      stats: { mastery: '80%', activeTime: '3.0 yrs', scripting: 'Fast' },
      desc: 'Automates data processing, neural nets setup, and quick utility scripting for asset management workflows.',
      lore: 'A versatile serpent blade that adapts instantly to automate repetitive tasks.'
    },
    {
      id: 'shader',
      name: 'Shader Artistry',
      rarity: 'legendary',
      icon: <Eye />,
      stats: { mastery: '85%', activeTime: '2.0 yrs', style: 'Surrealist' },
      desc: 'Custom mathematical fragment and vertex shaders. Used for wind-blown foliage swaying, water refraction, and dreamcore bloom styling.',
      lore: 'Unlocks the visual spectrum. Transforms numbers directly into moving light coordinates.'
    },
    {
      id: 'git',
      name: 'Git Version Control',
      rarity: 'common',
      icon: <GitBranch />,
      stats: { mastery: '90%', activeTime: '4.0 yrs', conflicts: 'Resolved' },
      desc: 'Managing team code trees, branching strategies, and codebase history repositories across projects.',
      lore: 'A reliable parchment scroll tracking all parallel timeline shifts.'
    }
  ];

  const [selectedSkill, setSelectedSkill] = useState(skills[0]);
  const [equippedSkills, setEquippedSkills] = useState(['ue']);

  const handleSelectSkill = (skill) => {
    setSelectedSkill(skill);
  };

  const handleToggleEquip = (id) => {
    setEquippedSkills(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="inventory">
      <div className="section-header">
        <div className="section-tag">
          <Shield size={14} />
          <span>EQUIPMENT SLOTS</span>
        </div>
        <h2 className="section-title">Relic Inventory</h2>
      </div>

      <div className="inventory-container">
        {/* Left Side: Slots Grid */}
        <motion.div 
          className="inventory-grid-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inventory-grid">
            {skills.map((s) => {
              const isSelected = selectedSkill.id === s.id;
              const isEquipped = equippedSkills.includes(s.id);
              
              return (
                <button
                  type="button"
                  key={s.id}
                  className={`inventory-slot ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectSkill(s)}
                >
                  <div className={`slot-rarity-dot rarity-dot-${s.rarity}`}></div>
                  
                  <div className="inventory-slot-icon">
                    {s.icon}
                  </div>
                  
                  <span className="inventory-slot-name">{s.name.split(' ')[0]}</span>
                  
                  {isEquipped && (
                    <div style={{
                      position: 'absolute',
                      bottom: '5px',
                      right: '5px',
                      background: 'var(--color-emerald)',
                      borderRadius: '50%',
                      width: '12px',
                      height: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifycontent: 'center',
                      color: '#000'
                    }}>
                      <Check size={8} strokeWidth={4} />
                    </div>
                  )}
                </button>
              );
            })}

            {/* Empty slots for game immersion */}
            {Array.from({ length: 9 - skills.length }).map((_, idx) => (
              <div key={`empty-${idx}`} className="inventory-slot" style={{ opacity: 0.2, cursor: 'default' }}>
                <span className="inventory-slot-name" style={{ fontSize: '0.6rem' }}>EMPTY</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Detailed Item Inspector */}
        <motion.div 
          className="inspector-card glass-panel glow-border-lavender"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          key={selectedSkill.id}
        >
          <div className="hud-corner tl"></div>
          <div className="hud-corner tr"></div>
          <div className="hud-corner bl"></div>
          <div className="hud-corner br"></div>

          <div className="inspector-header">
            <div className="inspector-icon-large" style={{ color: `var(--color-${selectedSkill.rarity === 'legendary' ? 'gold' : selectedSkill.rarity === 'epic' ? 'lavender' : selectedSkill.rarity === 'rare' ? 'cyan' : 'text-muted'})` }}>
              {selectedSkill.icon}
            </div>
            <div className="inspector-title-container">
              <h3 className="inspector-name">{selectedSkill.name}</h3>
              <span className={`inspector-rarity-text text-${selectedSkill.rarity}`}>
                {selectedSkill.rarity} Relic
              </span>
            </div>
          </div>

          <div className="inspector-stats">
            {Object.entries(selectedSkill.stats).map(([k, v]) => (
              <div key={k} className="inspector-stat-row">
                <span style={{ textTransform: 'uppercase', color: 'var(--text-muted)' }}>{k}</span>
                <span style={{ color: 'white', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>

          <div className="inspector-description">
            <p style={{ marginBottom: '10px' }}>{selectedSkill.desc}</p>
            <p style={{ fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--color-peach)' }}>
              "{selectedSkill.lore}"
            </p>
          </div>

          <button 
            type="button" 
            className="btn-glass inspector-action-btn"
            onClick={() => handleToggleEquip(selectedSkill.id)}
            style={{
              borderColor: equippedSkills.includes(selectedSkill.id) ? 'var(--color-emerald)' : 'var(--color-cyan)',
              boxShadow: equippedSkills.includes(selectedSkill.id) ? 'var(--glow-emerald)' : 'var(--glow-cyan)',
            }}
          >
            {equippedSkills.includes(selectedSkill.id) ? 'UNEQUIP RELIC' : 'EQUIP RELIC'}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
