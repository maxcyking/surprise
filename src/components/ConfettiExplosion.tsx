'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
}

export default function ConfettiExplosion() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const colors = [
      '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7',
      '#dda0dd', '#98d8c8', '#f7dc6f', '#bb8fce', '#85c1e9'
    ];

    // Check if window is available (client-side)
    if (typeof window !== 'undefined') {
      const pieces: ConfettiPiece[] = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 5,
        rotation: Math.random() * 360,
      }));

      setConfetti(pieces);
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute"
          style={{
            backgroundColor: piece.color,
            width: piece.size,
            height: piece.size,
            borderRadius: Math.random() > 0.5 ? '50%' : '0%',
          }}
          initial={{
            x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
            y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
            rotate: 0,
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: piece.x,
            y: piece.y + (typeof window !== 'undefined' ? window.innerHeight : 800),
            rotate: piece.rotation + 720,
            scale: 1,
            opacity: 0,
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            ease: "easeOut",
            delay: Math.random() * 0.5,
          }}
        />
      ))}
      
      {/* Emoji Confetti */}
      {['🎉', '🎊', '🎈', '🎂', '🎁', '✨', '🌟', '💖', '🎵', '🎶'].map((emoji, index) => (
        <motion.div
          key={`emoji-confetti-${index}`}
          className="absolute text-2xl"
          initial={{
            x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
            y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
            rotate: 0,
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1200,
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
            rotate: Math.random() * 720,
            scale: [0, 1.5, 1],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            ease: "easeOut",
            delay: Math.random() * 1,
          }}
        >
          {emoji}
        </motion.div>
      ))}
      
      {/* Sparkle Burst */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 bg-yellow-400 rounded-full"
          style={{
            boxShadow: '0 0 6px #ffd700',
          }}
          initial={{
            x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
            y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
            scale: 0,
          }}
          animate={{
            x: (typeof window !== 'undefined' ? window.innerWidth / 2 : 600) + (Math.cos(i * 18 * Math.PI / 180) * 200),
            y: (typeof window !== 'undefined' ? window.innerHeight / 2 : 400) + (Math.sin(i * 18 * Math.PI / 180) * 200),
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
            delay: i * 0.05,
          }}
        />
      ))}
    </div>
  );
}