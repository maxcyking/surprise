'use client';

import { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Wind, Scissors } from 'lucide-react';
import * as THREE from 'three';
import LoadingSpinner from './LoadingSpinner';
import BirthdayFallback from './BirthdayFallback';

// 3D Birthday Cake Component
function BirthdayCake3D({ candlesLit, cakeCut }: { candlesLit: boolean; cakeCut: boolean }) {
  const cakeRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <group ref={cakeRef}>
      {/* Cake Base */}
      <mesh 
        position={[0, -0.25, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[1.2, 1.2, 0.5, 32]} />
        <meshStandardMaterial 
          color={hovered ? "#d2691e" : "#8b4513"} 
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Cake Top Layer */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.3, 32]} />
        <meshStandardMaterial 
          color="#fff8dc" 
          roughness={0.6}
          metalness={0.05}
        />
      </mesh>

      {/* Cake Cut Line */}
      {cakeCut && (
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <planeGeometry args={[0.02, 1]} />
          <meshStandardMaterial color="#666666" transparent opacity={0.8} />
        </mesh>
      )}
      
      {/* Candles */}
      {Array.from({ length: 5 }, (_, i) => {
        const angle = (i / 5) * Math.PI * 2;
        const x = Math.cos(angle) * 0.6;
        const z = Math.sin(angle) * 0.6;
        
        return (
          <group key={i} position={[x, 0.5, z]}>
            {/* Candle Stick */}
            <mesh>
              <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
              <meshStandardMaterial color="#ffff99" />
            </mesh>
            
            {/* Candle Flame */}
            {candlesLit && (
              <Flame position={[0, 0.25, 0]} delay={i * 0.2} />
            )}
            
            {/* Smoke particles when blown out */}
            {!candlesLit && (
              <SmokeParticle position={[0, 0.25, 0]} delay={i * 0.3} />
            )}
          </group>
        );
      })}

      {/* Decorative elements */}
      <mesh position={[0, 0.25, 0]}>
        <torusGeometry args={[0.9, 0.05, 8, 32]} />
        <meshStandardMaterial color="#ff69b4" />
      </mesh>
    </group>
  );
}

// 3D Flame Component
function Flame({ position, delay }: { position: [number, number, number]; delay: number }) {
  const flameRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (flameRef.current) {
      const time = state.clock.elapsedTime + delay;
      flameRef.current.scale.y = 1 + Math.sin(time * 8) * 0.2;
      flameRef.current.scale.x = 1 + Math.sin(time * 6) * 0.1;
      (flameRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.5 + Math.sin(time * 10) * 0.2;
    }
  });

  return (
    <mesh ref={flameRef} position={position}>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshStandardMaterial 
        color="#ff4500"
        emissive="#ff6600"
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

// 3D Smoke Particle Component
function SmokeParticle({ position, delay }: { position: [number, number, number]; delay: number }) {
  const smokeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (smokeRef.current) {
      const time = state.clock.elapsedTime + delay;
      smokeRef.current.position.y = position[1] + Math.sin(time * 2) * 0.3 + time * 0.2;
      (smokeRef.current.material as THREE.MeshStandardMaterial).opacity = Math.max(0, 0.5 - time * 0.1);
      smokeRef.current.scale.setScalar(1 + time * 0.5);
    }
  });

  return (
    <mesh ref={smokeRef} position={position}>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial 
        color="#888888"
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

// 3D Knife Component
function Knife3D({ show, onCutComplete }: { show: boolean; onCutComplete: () => void }) {
  const knifeRef = useRef<THREE.Group>(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  useFrame((state) => {
    if (knifeRef.current && show && !animationComplete) {
      const time = state.clock.elapsedTime;
      const progress = Math.min(time * 0.5, 1);
      
      // Animate knife position
      knifeRef.current.position.x = -3 + progress * 3;
      knifeRef.current.position.y = 2 - progress * 1.5;
      knifeRef.current.rotation.z = -Math.PI / 4 + progress * Math.PI / 4;
      
      if (progress >= 1 && !animationComplete) {
        setAnimationComplete(true);
        setTimeout(onCutComplete, 500);
      }
    }
  });

  if (!show) return null;

  return (
    <group ref={knifeRef} position={[-3, 2, 0]} rotation={[0, 0, -Math.PI / 4]}>
      {/* Knife Handle */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      
      {/* Knife Blade */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.02, 0.8, 0.1]} />
        <meshStandardMaterial 
          color="#c0c0c0" 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Blade Edge */}
      <mesh position={[0.01, 0.2, 0]}>
        <boxGeometry args={[0.005, 0.8, 0.08]} />
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={1}
          roughness={0}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

// Floating Balloons
function FloatingBalloons() {
  const balloonsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (balloonsRef.current) {
      balloonsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2 + 1;
      balloonsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={balloonsRef} position={[2.5, 1, 0]}>
      {Array.from({ length: 3 }, (_, i) => (
        <group key={i} position={[i * 0.3, i * 0.2, 0]}>
          <mesh>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial 
              color={['#ff1493', '#00bfff', '#32cd32'][i]} 
              metalness={0.1}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.002, 0.002, 0.6, 4]} />
            <meshStandardMaterial color="#654321" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 3D Confetti
function Confetti3D() {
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
      {Array.from({ length: 15 }, (_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 6,
            Math.random() * 3,
            (Math.random() - 0.5) * 6
          ]}
        >
          <boxGeometry args={[0.05, 0.05, 0.05]} />
          <meshStandardMaterial 
            color={new THREE.Color().setHSL(Math.random(), 1, 0.6)} 
          />
        </mesh>
      ))}
    </group>
  );
}

// Main 3D Scene Component
function Scene3D({ candlesLit, cakeCut, showKnife, onCutComplete }: {
  candlesLit: boolean;
  cakeCut: boolean;
  showKnife: boolean;
  onCutComplete: () => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, 3, -5]} intensity={0.5} color="#ff69b4" />
      <spotLight 
        position={[0, 8, 0]} 
        angle={0.3} 
        penumbra={1} 
        intensity={0.8}
        castShadow
      />
      
      <BirthdayCake3D candlesLit={candlesLit} cakeCut={cakeCut} />
      <FloatingBalloons />
      <Confetti3D />
      <Knife3D show={showKnife} onCutComplete={onCutComplete} />
      
      <Text
        position={[0, 3.5, 0]}
        fontSize={0.3}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
      >
        🎉 HAPPY BIRTHDAY! 🎉
      </Text>
      
      <OrbitControls 
        enablePan={false} 
        enableZoom={true}
        minDistance={4}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 6}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </>
  );
}

// Main Component
export default function Interactive3DBirthdayScene() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showCakeButton, setShowCakeButton] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const [showKnife, setShowKnife] = useState(false);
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

  const blowCandles = () => {
    setCandlesLit(false);
    setTimeout(() => {
      setShowCakeButton(true);
    }, 2000);
  };

  const cutCake = () => {
    setShowKnife(true);
  };

  const handleCutComplete = () => {
    setCakeCut(true);
  };

  if (!mounted) {
    return <LoadingSpinner />;
  }

  if (!hasWebGL) {
    return <BirthdayFallback />;
  }

  return (
    <div className="w-full h-96 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-lg relative overflow-hidden">
      {/* 3D Canvas */}
      <div className="w-full h-80 mb-4">
        <Suspense fallback={<LoadingSpinner />}>
          <Canvas 
            camera={{ position: [0, 3, 6], fov: 60 }}
            gl={{ 
              antialias: true,
              alpha: true,
              powerPreference: "default"
            }}
            shadows
            onError={() => setHasWebGL(false)}
          >
            <Scene3D 
              candlesLit={candlesLit}
              cakeCut={cakeCut}
              showKnife={showKnife}
              onCutComplete={handleCutComplete}
            />
          </Canvas>
        </Suspense>
      </div>

      {/* Interactive Buttons */}
      <div className="relative z-20 flex flex-col items-center space-y-3">
        <AnimatePresence>
          {candlesLit && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Button
                onClick={blowCandles}
                className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Wind className="mr-2" size={16} />
                Blow Candles
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCakeButton && !cakeCut && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Button
                onClick={cutCake}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Scissors className="mr-2" size={16} />
                Cut the Cake
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {cakeCut && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="text-center"
            >
              <motion.h3
                className="text-xl font-bold text-yellow-400 mb-1"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                🎉 Cake Cut! Enjoy! 🎉
              </motion.h3>
              <p className="text-gray-300 text-sm">Hope your birthday is as sweet as this cake!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Initial Instructions */}
      <AnimatePresence>
        {candlesLit && (
          <motion.div
            className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <p className="text-gray-300 text-xs">🎂 Make a wish and blow out the candles! 🎂</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}