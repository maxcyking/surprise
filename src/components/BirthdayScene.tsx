'use client';

import { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere, Cone } from '@react-three/drei';
import * as THREE from 'three';
import LoadingSpinner from './LoadingSpinner';
import BirthdayFallback from './BirthdayFallback';

function BirthdayCake() {
  const cakeRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={cakeRef}>
      {/* Cake Base */}
      <Box
        args={[2, 0.5, 2]}
        position={[0, -0.25, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial color={hovered ? "#ff69b4" : "#8b4513"} />
      </Box>
      
      {/* Cake Top */}
      <Box args={[1.8, 0.3, 1.8]} position={[0, 0.15, 0]}>
        <meshStandardMaterial color="#fff8dc" />
      </Box>
      
      {/* Candles */}
      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} position={[
          (i - 2) * 0.4,
          0.5,
          0
        ]}>
          <Box args={[0.05, 0.3, 0.05]}>
            <meshStandardMaterial color="#ffff00" />
          </Box>
          <Sphere args={[0.03]} position={[0, 0.2, 0]}>
            <meshStandardMaterial color="#ff4500" emissive="#ff4500" emissiveIntensity={0.5} />
          </Sphere>
        </group>
      ))}
    </group>
  );
}

function FloatingBalloons() {
  const balloonsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (balloonsRef.current) {
      balloonsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={balloonsRef} position={[3, 2, 0]}>
      {Array.from({ length: 3 }, (_, i) => (
        <group key={i} position={[i * 0.5, i * 0.3, 0]}>
          <Sphere args={[0.3]} position={[0, 0, 0]}>
            <meshStandardMaterial 
              color={['#ff1493', '#00bfff', '#32cd32'][i]} 
              metalness={0.1}
              roughness={0.1}
            />
          </Sphere>
          <Box args={[0.01, 1, 0.01]} position={[0, -0.5, 0]}>
            <meshStandardMaterial color="#654321" />
          </Box>
        </group>
      ))}
    </group>
  );
}

function PartyHat() {
  const hatRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (hatRef.current) {
      hatRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group position={[-3, 1, 0]}>
      <Cone ref={hatRef} args={[0.5, 1.5, 8]} position={[0, 0.75, 0]}>
        <meshStandardMaterial color="#9932cc" />
      </Cone>
      <Sphere args={[0.1]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#ffd700" />
      </Sphere>
    </group>
  );
}

function Confetti() {
  const confettiRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (confettiRef.current) {
      confettiRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 2 + i) * 0.5 + 2;
        child.rotation.x += 0.02;
        child.rotation.y += 0.02;
      });
    }
  });

  return (
    <group ref={confettiRef}>
      {Array.from({ length: 20 }, (_, i) => (
        <Box
          key={i}
          args={[0.05, 0.05, 0.05]}
          position={[
            (Math.random() - 0.5) * 8,
            Math.random() * 4,
            (Math.random() - 0.5) * 8
          ]}
        >
          <meshStandardMaterial 
            color={new THREE.Color().setHSL(Math.random(), 1, 0.5)} 
          />
        </Box>
      ))}
    </group>
  );
}

export default function BirthdayScene() {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
      }
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!mounted) {
    return <LoadingSpinner />;
  }

  if (!hasWebGL) {
    return <BirthdayFallback />;
  }

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden">
      <Suspense fallback={<LoadingSpinner />}>
        <Canvas 
          camera={{ position: [0, 2, 8], fov: 50 }}
          gl={{ 
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: false,
            powerPreference: "default"
          }}
          onCreated={({ gl }) => {
            gl.setClearColor('#000000', 0);
          }}
          onError={() => setHasWebGL(false)}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff69b4" />
          
          <BirthdayCake />
          <FloatingBalloons />
          <PartyHat />
          <Confetti />
          
          <Text
            position={[0, 3, 0]}
            fontSize={0.5}
            color="#ffd700"
            anchorX="center"
            anchorY="middle"
          >
            🎉 HAPPY BIRTHDAY! 🎉
          </Text>
          
          <OrbitControls 
            enablePan={false} 
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 4}
            enableDamping={true}
            dampingFactor={0.05}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}