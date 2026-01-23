import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Box, RoundedBox, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Animated Mattress Component
const AnimatedMattress = ({ mousePosition }) => {
  const meshRef = useRef();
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
        ref={meshRef}
        args={[4, 0.6, 2.5]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.3}
          metalness={0.1}
          envMapIntensity={0.5}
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
const Particles = ({ count = 100 }) => {
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const position = [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 15
      ];
      const scale = Math.random() * 0.05 + 0.02;
      temp.push({ position, scale });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <Float key={i} speed={2} rotationIntensity={0} floatIntensity={2}>
          <Sphere
            position={particle.position}
            args={[particle.scale, 8, 8]}
          >
            <meshStandardMaterial
              color={i % 3 === 0 ? "#06b6d4" : i % 3 === 1 ? "#8b5cf6" : "#ec4899"}
              emissive={i % 3 === 0 ? "#06b6d4" : i % 3 === 1 ? "#8b5cf6" : "#ec4899"}
              emissiveIntensity={2}
              transparent
              opacity={0.8}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
};

// Glowing Orbs
const GlowingOrbs = () => {
  const orb1Ref = useRef();
  const orb2Ref = useRef();
  const orb3Ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (orb1Ref.current) {
      orb1Ref.current.position.x = Math.sin(t * 0.3) * 3;
      orb1Ref.current.position.y = Math.cos(t * 0.4) * 2 + 1;
    }
    if (orb2Ref.current) {
      orb2Ref.current.position.x = Math.cos(t * 0.2) * 4;
      orb2Ref.current.position.y = Math.sin(t * 0.3) * 1.5 - 1;
    }
    if (orb3Ref.current) {
      orb3Ref.current.position.z = Math.sin(t * 0.25) * 3;
      orb3Ref.current.position.y = Math.cos(t * 0.35) * 1 + 0.5;
    }
  });

  return (
    <>
      <Sphere ref={orb1Ref} args={[0.3, 32, 32]} position={[-3, 2, -2]}>
        <MeshDistortMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={2}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.7}
        />
      </Sphere>
      <Sphere ref={orb2Ref} args={[0.4, 32, 32]} position={[3, -1, -3]}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={2}
          distort={0.3}
          speed={1.5}
          transparent
          opacity={0.7}
        />
      </Sphere>
      <Sphere ref={orb3Ref} args={[0.25, 32, 32]} position={[0, 1, 3]}>
        <MeshDistortMaterial
          color="#ec4899"
          emissive="#ec4899"
          emissiveIntensity={2}
          distort={0.5}
          speed={2.5}
          transparent
          opacity={0.7}
        />
      </Sphere>
    </>
  );
};

// Main Scene
const Scene = ({ mousePosition }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#06b6d4" />
      <pointLight position={[0, 5, 0]} intensity={1} color="#8b5cf6" />
      <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={1} color="#ec4899" />
      
      <AnimatedMattress mousePosition={mousePosition} />
      <Particles count={80} />
      <GlowingOrbs />
      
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

// Loading Fallback
const Loader = () => {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#3b82f6" />
    </mesh>
  );
};

// Main Canvas Component
const MattressCanvas = ({ mousePosition }) => {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={<Loader />}>
        <Scene mousePosition={mousePosition} />
      </Suspense>
    </Canvas>
  );
};

export default MattressCanvas;
