'use client';

import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function SimpleCake() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group>
      {/* Cake Base */}
      <mesh 
        ref={meshRef}
        position={[0, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[1, 1, 0.5, 16]} />
        <meshStandardMaterial color={hovered ? "#ff69b4" : "#8b4513"} />
      </mesh>
      
      {/* Cake Top */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.2, 16]} />
        <meshStandardMaterial color="#fff8dc" />
      </mesh>
      
      {/* Simple Candles */}
      {Array.from({ length: 3 }, (_, i) => (
        <group key={i} position={[(i - 1) * 0.4, 0.7, 0]}>
          <mesh>
            <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
            <meshStandardMaterial color="#ffff00" />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#ff4500" emissive="#ff4500" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SimpleBallon() {
  const balloonRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (balloonRef.current) {
      balloonRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1 + 1.5;
    }
  });

  return (
    <group ref={balloonRef} position={[2, 1.5, 0]}>
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#ff1493" />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.8, 4]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
    </group>
  );
}

export default function SimpleBirthdayScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-lg">
        <div className="text-white text-lg">Loading 3D Scene...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden bg-gradient-to-br from-purple-900/50 to-blue-900/50">
      <Canvas 
        camera={{ position: [0, 2, 5], fov: 60 }}
        gl={{ 
          antialias: false,
          alpha: true,
          powerPreference: "low-power"
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        
        <SimpleCake />
        <SimpleBallon />
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={true}
          minDistance={3}
          maxDistance={8}
          maxPolarAngle={Math.PI / 2}
          enableDamping={true}
          dampingFactor={0.1}
        />
      </Canvas>
    </div>
  );
}