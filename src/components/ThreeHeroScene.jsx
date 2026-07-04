import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Swaying Grass Component
function SwayingGrass({ position, scale = [1, 1, 1], delay = 0 }) {
  const meshRef = useRef();
  
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    // Swaying motion using sine wave
    meshRef.current.rotation.z = Math.sin(time * 2 + delay) * 0.15;
    meshRef.current.rotation.x = Math.cos(time * 1.5 + delay) * 0.08;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <coneGeometry args={[0.08, 0.6, 4]} />
      <meshStandardMaterial 
        color="#34d399" 
        emissive="#065f46" 
        emissiveIntensity={0.3} 
        flatShading
      />
    </mesh>
  );
}

// Glowing Voxel Crystals (Minecraft inspired)
function VoxelCrystal({ position, color = "#22d3ee", scale = [1, 1, 1] }) {
  const meshRef = useRef();
  
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.5;
    meshRef.current.rotation.x = time * 0.2;
  });

  return (
    <Float speed={2} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <octahedronGeometry args={[0.25]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={1.5}
          transparent
          opacity={0.95}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
}

// Biomechanical Plants (Mecha Chameleon inspired)
function BiomechanicalPlant({ position, scale = [1, 1, 1] }) {
  const stalkRef = useRef();
  const bulbRef = useRef();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    // Pulsing light intensity & slight swaying
    stalkRef.current.rotation.y = Math.sin(time) * 0.1;
    if (bulbRef.current) {
      bulbRef.current.material.emissiveIntensity = 1.0 + Math.sin(time * 3) * 0.5;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Curved stalk */}
      <mesh ref={stalkRef} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.04, 0.4, 6]} />
        <meshStandardMaterial color="#c084fc" roughness={0.8} />
      </mesh>
      {/* Glowing bulb */}
      <mesh ref={bulbRef} position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial 
          color="#fb923c" 
          emissive="#fb923c" 
          emissiveIntensity={1.2} 
        />
      </mesh>
    </group>
  );
}

// Low-poly Dream Island
function DreamIsland({ position, scale = [1, 1, 1], rotation = [0, 0, 0] }) {
  const islandRef = useRef();
  
  return (
    <group position={position} scale={scale} rotation={rotation} ref={islandRef}>
      {/* The main island body (low-poly rock) */}
      <mesh position={[0, 0, 0]}>
        <dodecahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial 
          color="#1e1b4b" 
          roughness={0.9} 
          metalness={0.2}
          flatShading
        />
      </mesh>
      
      {/* Grass top layers */}
      <mesh position={[0, 0.8, 0]} scale={[1.3, 0.3, 1.3]}>
        <dodecahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial 
          color="#10b981" 
          roughness={0.7} 
          flatShading
        />
      </mesh>

      {/* Swaying grass on top */}
      <SwayingGrass position={[-0.4, 1, 0.2]} scale={[0.8, 0.8, 0.8]} delay={0} />
      <SwayingGrass position={[0.2, 1, -0.4]} scale={[1, 1.2, 1]} delay={0.5} />
      <SwayingGrass position={[0.5, 1, 0.3]} scale={[0.6, 0.7, 0.6]} delay={1.2} />
      <SwayingGrass position={[-0.2, 1, -0.6]} scale={[0.9, 1, 0.9]} delay={0.8} />
      
      {/* Voxel crystals popping out */}
      <VoxelCrystal position={[-0.8, 1.2, -0.2]} color="#22d3ee" scale={[1.2, 1.2, 1.2]} />
      <VoxelCrystal position={[0.8, 1.3, 0.6]} color="#fbbf24" scale={[0.8, 0.8, 0.8]} />

      {/* Biomechanical plants */}
      <BiomechanicalPlant position={[0.3, 1, 0.6]} scale={[1.2, 1.2, 1.2]} />
      <BiomechanicalPlant position={[-0.6, 1, -0.7]} scale={[0.9, 0.9, 0.9]} />
    </group>
  );
}

// Floating Fireflies Particle System
function Fireflies({ count = 80 }) {
  const pointsRef = useRef();
  
  // Create randomized positions & noise seeds
  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8 + 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  });

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    const posArray = pointsRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Drift upwards slowly
      posArray[idx + 1] += 0.004 * Math.sin(time + i);
      if (posArray[idx + 1] > 6) posArray[idx + 1] = -2;
      
      // Left-right floating sway
      posArray[idx] += 0.002 * Math.cos(time * 0.5 + i);
      posArray[idx + 2] += 0.002 * Math.sin(time * 0.5 + i);
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial 
        color="#fb923c" 
        size={0.07} 
        transparent 
        opacity={0.8}
        sizeAttenuation 
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Clouds Component (moving/drifting)
function FloatingClouds() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    groupRef.current.children.forEach((cloud, index) => {
      cloud.position.x = cloud.userData.startX + Math.sin(time * 0.05 + index) * 2;
      cloud.position.y = cloud.userData.startY + Math.cos(time * 0.08 + index) * 0.5;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Cloud 1 */}
      <mesh position={[-5, 3, -4]} userData={{ startX: -5, startY: 3 }}>
        <dodecahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#c084fc" transparent opacity={0.25} roughness={0.9} flatShading />
      </mesh>
      {/* Cloud 2 */}
      <mesh position={[6, 2, -6]} userData={{ startX: 6, startY: 2 }}>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#22d3ee" transparent opacity={0.2} roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

// Camera parallax mouse controller
function SceneController({ mouse }) {
  useFrame(({ camera }) => {
    // Lerp camera to target based on mouse coordinates (creates subtle parallax)
    const targetX = (mouse.x * 2.5);
    const targetY = 2 + (mouse.y * 1.5);
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    
    // Always look at the center main island
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

export default function ThreeHeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    // Normalize coordinates -1 to 1
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = -(event.clientY / window.innerHeight) * 2 + 1;
    setMouse({ x, y });
  };

  return (
    <div 
      className="hero-canvas-container" 
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0,
        pointerEvents: 'none' 
      }}
      onMouseMove={handleMouseMove}
    >
      <Canvas style={{ pointerEvents: 'auto' }}>
        {/* Lights */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[5, 10, 5]} 
          intensity={1.2} 
          color="#c084fc" 
          castShadow 
        />
        
        {/* Glowing Interactive Mouse Light */}
        <pointLight 
          position={[mouse.x * 6, mouse.y * 4, 2]} 
          intensity={1.5} 
          distance={8} 
          color="#22d3ee" 
        />
        
        {/* Soft Surrealist Fog */}
        <fog attach="fog" args={['#050512', 4, 18]} />
        
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
        
        {/* Scene controller for tilt parallax */}
        <SceneController mouse={mouse} />

        {/* Dream Islands floating in the void */}
        {/* Center Main Island */}
        <Float speed={1.5} floatIntensity={0.6} floatingRange={[-0.15, 0.15]}>
          <DreamIsland position={[0, -0.2, 0]} scale={[1.2, 1.2, 1.2]} />
        </Float>
        
        {/* Left Secondary Island */}
        <Float speed={2} floatIntensity={1} floatingRange={[-0.2, 0.2]}>
          <DreamIsland position={[-3.5, 0.8, -2.5]} scale={[0.8, 0.8, 0.8]} rotation={[0, 1.2, 0.2]} />
        </Float>
        
        {/* Right Secondary Island */}
        <Float speed={1.8} floatIntensity={0.8} floatingRange={[-0.25, 0.25]}>
          <DreamIsland position={[3.8, -0.5, -1.8]} scale={[0.7, 0.7, 0.7]} rotation={[0.2, -0.8, -0.1]} />
        </Float>

        {/* Dream Clouds */}
        <FloatingClouds />

        {/* Glowing Fireflies */}
        <Fireflies count={90} />
      </Canvas>
    </div>
  );
}
