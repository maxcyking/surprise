'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TrailPoint {
  x: number;
  y: number;
  id: number;
}

export default function CursorTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([]);

  useEffect(() => {
    let animationFrame: number;
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        id: trailId++
      };

      setTrail(prev => [...prev.slice(-15), newPoint]);
    };

    const animateTrail = () => {
      setTrail(prev => prev.filter(point => Date.now() - point.id < 1000));
      animationFrame = requestAnimationFrame(animateTrail);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrame = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      {/* Cursor Trail */}
      <AnimatePresence>
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            className="fixed pointer-events-none z-50"
            style={{
              left: point.x - 4,
              top: point.y - 4,
            }}
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 0, opacity: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div 
              className="w-2 h-2 rounded-full"
              style={{
                background: `hsl(${(index * 20) % 360}, 70%, 60%)`,
                boxShadow: `0 0 10px hsl(${(index * 20) % 360}, 70%, 60%)`,
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Sparkle Effects */}
      <AnimatePresence>
        {trail.slice(-3).map((point) => (
          <motion.div
            key={`sparkle-${point.id}`}
            className="fixed pointer-events-none z-40"
            style={{
              left: point.x - 8,
              top: point.y - 8,
            }}
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: 180 }}
            exit={{ scale: 0, rotate: 360 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="text-yellow-400 text-lg">✨</div>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}