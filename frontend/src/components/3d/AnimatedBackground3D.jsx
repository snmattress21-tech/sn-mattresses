import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Animated Background Spheres
const BackgroundSphere = ({ position, color, scale, speed }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[scale, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.15}
        />
      </Sphere>
    </Float>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <BackgroundSphere position={[-4, 2, -5]} color="#06b6d4" scale={2} speed={1} />
      <BackgroundSphere position={[4, -2, -8]} color="#8b5cf6" scale={3} speed={0.8} />
      <BackgroundSphere position={[0, 3, -10]} color="#ec4899" scale={2.5} speed={1.2} />
      <BackgroundSphere position={[-3, -3, -6]} color="#3b82f6" scale={1.5} speed={0.9} />
      <BackgroundSphere position={[5, 1, -7]} color="#f59e0b" scale={1.8} speed={1.1} />
    </>
  );
};

const AnimatedBackground3D = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default AnimatedBackground3D;
