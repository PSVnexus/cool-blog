import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckSquare, Play, Target, Award } from 'lucide-react';

export default function Missions() {
  const initialMissions = [
    {
      id: 'm1',
      num: 'MISSION 01 // MAIN QUEST',
      title: 'Project Aetheria',
      status: 'active', // active, completed, side
      difficulty: 'Rank S',
      desc: 'Architecting an immersive, real-time multiplayer RPG world in Unreal Engine 5. Focuses on voxel terrain deformation, network socket replication, and compute-shader foliage simulation.',
      objectives: [
        { text: 'Integrate high-precision custom physics solvers.', checked: true },
        { text: 'Optimize render pass for low-poly atmospheric fog.', checked: false },
        { text: 'Setup client-server network state synchronization.', checked: true }
      ],
      tech: ['Unreal Engine 5', 'C++', 'HLSL Shaders', 'WebSockets']
    },
    {
      id: 'm2',
      num: 'MISSION 02 // WORLD BUILD',
      title: 'Mecha Garden Simulator',
      status: 'completed',
      difficulty: 'Rank A',
      desc: 'A procedural ecosystem showcasing biomechanical plants and robotic insect AI. Built with custom meshes sculpted in Blender and rendered in real-time in the browser.',
      objectives: [
        { text: 'Program A* pathfinding for mecha-insect entities.', checked: true },
        { text: 'Model 15 custom low-poly plant meshes in Blender.', checked: true },
        { text: 'Implement vertex shaders for wind-blown grass sways.', checked: true }
      ],
      tech: ['Three.js', 'React', 'Blender 3D', 'GLSL Shaders']
    },
    {
      id: 'm3',
      num: 'MISSION 03 // SIDE QUEST',
      title: 'Quest Ledger HUD API',
      status: 'side',
      difficulty: 'Rank B',
      desc: 'An open-source library that turns standard browser admin dashboards into immersive gaming HUDs. Features glassmorphic cards and interactive inventory styles.',
      objectives: [
        { text: 'Create lightweight CSS glassmorphism overlay sheets.', checked: true },
        { text: 'Design high-performance Canvas cursor glow follow.', checked: true },
        { text: 'Integrate state management hooks for profile stats.', checked: true }
      ],
      tech: ['React.js', 'Framer Motion', 'Vanilla CSS', 'HTML5 Canvas']
    }
  ];

  const [missions, setMissions] = useState(initialMissions);

  const toggleObjective = (missionId, objIdx) => {
    setMissions(prev => 
      prev.map(m => {
        if (m.id === missionId) {
          const newObj = [...m.objectives];
          newObj[objIdx] = { ...newObj[objIdx], checked: !newObj[objIdx].checked };
          return { ...m, objectives: newObj };
        }
        return m;
      })
    );
  };

  return (
    <section id="missions">
      <div className="section-header">
        <div className="section-tag">
          <Shield size={14} />
          <span>CAMPAIGN LOG</span>
        </div>
        <h2 className="section-title">Active Missions</h2>
      </div>

      <div className="mission-grid">
        {missions.map((m, idx) => (
          <motion.div
            key={m.id}
            className={`mission-card glass-panel ${
              m.status === 'completed' 
                ? 'glow-border-emerald' 
                : m.status === 'active' 
                  ? 'glow-border-cyan' 
                  : 'glow-border-lavender'
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            {/* HUD Corner markers */}
            <div className="hud-corner tl"></div>
            <div className="hud-corner tr"></div>
            <div className="hud-corner bl"></div>
            <div className="hud-corner br"></div>

            <div className="mission-header">
              <span className="mission-num">{m.num}</span>
              <span className="mission-difficulty">{m.difficulty}</span>
            </div>

            <h3 className="mission-title">
              <span className="mission-marker"></span>
              {m.title}
            </h3>

            <div className={`mission-status-badge status-${m.status}`}>
              {m.status === 'active' && <Play size={10} fill="currentColor" />}
              {m.status === 'completed' && <Award size={10} />}
              {m.status === 'side' && <Target size={10} />}
              <span>{m.status}</span>
            </div>

            <p className="mission-desc">{m.desc}</p>

            <div className="mission-objectives-container">
              <h4 className="mission-objectives-title">Objectives Checklist</h4>
              <ul className="mission-objectives">
                {m.objectives.map((obj, oIdx) => (
                  <li 
                    key={oIdx} 
                    className={`objective-item ${obj.checked ? 'checked' : ''}`}
                    onClick={() => toggleObjective(m.id, oIdx)}
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="objective-checkbox"></span>
                    <span>{obj.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mission-tech-tags">
              {m.tech.map((t, tIdx) => (
                <span key={tIdx} className="tech-tag">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
