import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

// Camera Parallax Controller
function CameraParallax() {
  const { camera, mouse } = useThree();
  useFrame(() => {
    // Interpolate camera position based on mouse position
    const targetX = mouse.x * 2.5;
    const targetY = mouse.y * 1.5 + 2; // Keep camera slightly elevated
    
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

// Wind-blown Grass Component (Low poly representation)
function GrassField({ count = 80 }) {
  const meshRef = useRef();

  // Create random coordinates on top of the island
  const positions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 2.2; // Keep on the island surface
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = 0.45; // Just above the island flat top
      const scaleY = Math.random() * 0.4 + 0.2;
      arr.push({ x, y, z, scaleY, delay: Math.random() * Math.PI });
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    // Access group children to animate individual grass blades
    meshRef.current.children.forEach((child, i) => {
      const data = positions[i];
      // Wind swaying effect using a compound sine wave
      child.rotation.z = Math.sin(time * 2 + data.delay) * 0.15 + 0.05;
      child.rotation.x = Math.cos(time * 1.5 + data.delay) * 0.1;
    });
  });

  return (
    <group ref={meshRef}>
      {positions.map((pos, idx) => (
        <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
          <coneGeometry args={[0.03, pos.scaleY, 3]} />
          <meshStandardMaterial 
            color="#50c878" 
            roughness={0.8} 
            emissive="#1e6b37"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

// Moving Clouds
function Clouds() {
  const groupRef = useRef();
  
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const time = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      // Move clouds slowly along x axis
      child.position.x += 0.003 * (i % 2 === 0 ? 1 : -1);
      // Reset position when cloud drifts off screen boundaries
      if (Math.abs(child.position.x) > 6) {
        child.position.x = -6 * (i % 2 === 0 ? 1 : -1);
      }
      // Gentle bobbing
      child.position.y += Math.sin(time + i) * 0.001;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Cloud 1 */}
      <mesh position={[-3, 2, -2]}>
        <sphereGeometry args={[0.6, 8, 8]} />
        <meshStandardMaterial color="#c3b1e1" transparent opacity={0.65} roughness={0.9} flatShading />
      </mesh>
      {/* Cloud 2 */}
      <mesh position={[2, 2.5, -3]}>
        <sphereGeometry args={[0.8, 8, 8]} />
        <meshStandardMaterial color="#a5f3fc" transparent opacity={0.55} roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

// Glowing Fireflies Component
function Fireflies({ count = 25 }) {
  const pointsRef = useRef();

  const fireflyData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.2 + 0.1,
        radius: Math.random() * 3 + 1,
        heightOffset: Math.random() * 2 + 0.5,
        phase: Math.random() * 100,
        meshRef: React.createRef()
      });
    }
    return data;
  }, [count]);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    fireflyData.forEach((fly) => {
      if (fly.meshRef.current) {
        // Spiral orbital motion
        const x = Math.cos(time * fly.speed + fly.angle) * fly.radius;
        const z = Math.sin(time * fly.speed + fly.angle) * fly.radius;
        const y = fly.heightOffset + Math.sin(time * 0.8 + fly.phase) * 0.5;
        fly.meshRef.current.position.set(x, y, z);
        
        // Pulse brightness
        const pulse = Math.sin(time * 2 + fly.phase) * 0.4 + 0.6;
        fly.meshRef.current.material.emissiveIntensity = pulse;
      }
    });
  });

  return (
    <group ref={pointsRef}>
      {fireflyData.map((fly, idx) => (
        <mesh key={idx} ref={fly.meshRef}>
          <sphereGeometry args={[0.04, 4, 4]} />
          <meshBasicMaterial 
            color="#00ffff"
            toneMapped={false}
          />
          <pointLight color="#00ffff" intensity={0.15} distance={0.8} decay={2} />
        </mesh>
      ))}
    </group>
  );
}

// Floating Minecraft Voxel Crystals
function VoxelCrystals() {
  const crystal1 = useRef();
  const crystal2 = useRef();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (crystal1.current) {
      crystal1.current.rotation.y = time * 0.8;
      crystal1.current.rotation.x = time * 0.3;
      crystal1.current.position.y = 1.5 + Math.sin(time * 1.5) * 0.15;
    }
    if (crystal2.current) {
      crystal2.current.rotation.y = -time * 0.6;
      crystal2.current.rotation.z = time * 0.4;
      crystal2.current.position.y = 1.2 + Math.cos(time * 1.2) * 0.12;
    }
  });

  return (
    <group>
      {/* Cyan Crystal */}
      <mesh ref={crystal1} position={[-1.2, 1.5, 0.8]}>
        <octahedronGeometry args={[0.18]} />
        <meshStandardMaterial 
          color="#00ffff" 
          emissive="#00aaaa" 
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
      {/* Gold Crystal */}
      <mesh ref={crystal2} position={[1.4, 1.2, -0.6]}>
        <octahedronGeometry args={[0.15]} />
        <meshStandardMaterial 
          color="#ffd700" 
          emissive="#b8860b" 
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

// Mecha Chameleon Glowing Biomechanical Plants
function BiomechanicalPlants() {
  const plantGroupRef = useRef();

  useFrame(({ clock }) => {
    if (!plantGroupRef.current) return;
    const time = clock.getElapsedTime();
    plantGroupRef.current.children.forEach((plant, i) => {
      // Pulsing organic plant glow
      const bulb = plant.children[1];
      if (bulb) {
        const pulse = Math.sin(time * 2.5 + i) * 0.4 + 0.7;
        bulb.material.emissiveIntensity = pulse;
      }
    });
  });

  // Create a few plants at fixed positions on the island
  const plants = [
    { pos: [-0.8, 0.4, -0.9], hue: '#ffcba4', stemHeight: 0.5 },
    { pos: [0.7, 0.4, 1.1], hue: '#c3b1e1', stemHeight: 0.6 },
    { pos: [0.0, 0.4, 0.8], hue: '#00ffff', stemHeight: 0.45 }
  ];

  return (
    <group ref={plantGroupRef}>
      {plants.map((p, idx) => (
        <group key={idx} position={p.pos}>
          {/* Stem */}
          <mesh position={[0, p.stemHeight / 2, 0]}>
            <cylinderGeometry args={[0.012, 0.02, p.stemHeight, 6]} />
            <meshStandardMaterial color="#1a1a2e" roughness={0.9} />
          </mesh>
          {/* Glowing Bud */}
          <mesh position={[0, p.stemHeight, 0]}>
            <dodecahedronGeometry args={[0.08]} />
            <meshStandardMaterial 
              color={p.hue} 
              emissive={p.hue} 
              emissiveIntensity={0.6} 
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// The Core Floating Island Landmass
function FloatingIsland() {
  return (
    <group position={[0, -0.6, 0]}>
      {/* Top Grass Deck */}
      <mesh position={[0, 0.4, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.5, 2.3, 0.1, 7]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.9} flatShading />
      </mesh>

      {/* Floating Island Soil Base (Low Poly Chunks) */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[2.3, 1.5, 0.4, 7]} />
        <meshStandardMaterial color="#4a3728" roughness={0.9} flatShading />
      </mesh>
      
      {/* Bottom Rocks & Crystals */}
      <mesh position={[0, -0.4, 0]}>
        <coneGeometry args={[1.5, 1.2, 7]} />
        <meshStandardMaterial color="#2c2c35" roughness={0.8} flatShading />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 5.5], fov: 45 }}
      gl={{ antialias: true }}
    >
      {/* Fog effect to blend in Dreamcore look */}
      <color attach="background" args={['#05050f']} />
      <fog attach="fog" args={['#05050f', 5, 9.5]} />

      {/* R3F Interactive Ambient Lights */}
      <ambientLight intensity={0.25} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={0.8} 
        color="#c3b1e1"
        castShadow 
      />
      <pointLight position={[-4, 3, -2]} color="#00ffff" intensity={0.5} />
      <pointLight position={[4, -2, 2]} color="#ffcba4" intensity={0.4} />

      {/* Main floating contents with gentle floating animation */}
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
        <FloatingIsland />
        <GrassField count={90} />
        <VoxelCrystals />
        <BiomechanicalPlants />
      </Float>

      {/* Background Elements */}
      <Clouds />
      <Fireflies count={20} />
      
      {/* Sparkling particle system for Dreamcore vibe */}
      <Sparkles 
        count={50} 
        scale={6} 
        size={1.5} 
        speed={0.2} 
        color="#c3b1e1" 
        opacity={0.5}
      />

      <CameraParallax />
    </Canvas>
  );
}
