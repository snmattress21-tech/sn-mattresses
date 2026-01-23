import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Animated Mattress Component
const AnimatedMattress = ({ mousePosition }) => {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      // Smooth rotation based on mouse
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePosition.x * 0.3,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mousePosition.y * 0.1 - 0.2,
        0.05
      );
      // Gentle floating
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main Mattress Body */}
      <RoundedBox
        args={[4, 0.6, 2.5]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.3}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Top Quilted Pattern Layer */}
      <RoundedBox
        args={[3.9, 0.15, 2.4]}
        radius={0.05}
        smoothness={4}
        position={[0, 0.35, 0]}
      >
        <meshStandardMaterial
          color="#e0e7ff"
          roughness={0.4}
          metalness={0.05}
        />
      </RoundedBox>

      {/* Glowing Edge Accent */}
      <mesh position={[0, 0, 1.3]}>
        <boxGeometry args={[4.1, 0.5, 0.05]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, 0, -1.3]}>
        <boxGeometry args={[4.1, 0.5, 0.05]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
};

// Floating Particles
const Particles = ({ count = 50 }) => {
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const position = [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 12
      ];
      const scale = Math.random() * 0.04 + 0.02;
      const color = i % 3 === 0 ? "#06b6d4" : i % 3 === 1 ? "#8b5cf6" : "#ec4899";
      temp.push({ position, scale, color });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <Float key={i} speed={2} rotationIntensity={0} floatIntensity={1.5}>
          <mesh position={particle.position}>
            <sphereGeometry args={[particle.scale, 8, 8]} />
            <meshStandardMaterial
              color={particle.color}
              emissive={particle.color}
              emissiveIntensity={2}
              transparent
              opacity={0.7}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

// Main Scene
const Scene = ({ mousePosition }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#06b6d4" />
      <pointLight position={[0, 5, 0]} intensity={1} color="#8b5cf6" />
      
      <AnimatedMattress mousePosition={mousePosition} />
      <Particles count={50} />
      
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.4}
        scale={10}
        blur={2}
        far={4}
      />
      
      <Environment preset="city" />
    </>
  );
};

// Main Canvas Component
const MattressCanvas = ({ mousePosition }) => {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Scene mousePosition={mousePosition} />
      </Suspense>
    </Canvas>
  );
};

export default MattressCanvas;
