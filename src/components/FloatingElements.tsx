'use client';

import { motion } from 'framer-motion';
import { Gift, Heart, Star, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const floatingElements = [
  { icon: Gift, color: 'text-pink-400', size: 24 },
  { icon: Heart, color: 'text-red-400', size: 20 },
  { icon: Star, color: 'text-yellow-400', size: 22 },
  { icon: Sparkles, color: 'text-purple-400', size: 18 },
  { icon: Gift, color: 'text-blue-400', size: 26 },
  { icon: Heart, color: 'text-green-400', size: 24 },
  { icon: Star, color: 'text-orange-400', size: 20 },
  { icon: Sparkles, color: 'text-cyan-400', size: 22 },
];

export default function FloatingElements() {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {floatingElements.map((element, index) => {
        const Icon = element.icon;
        const initialX = Math.random() * dimensions.width;
        const animateX = Math.random() * dimensions.width;
        
        return (
          <motion.div
            key={index}
            className={`absolute ${element.color}`}
            initial={{
              x: initialX,
              y: dimensions.height + 50,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: -50,
              rotate: 360,
              opacity: [0, 1, 1, 0],
              x: animateX,
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Icon size={element.size} />
            </motion.div>
          </motion.div>
        );
      })}
      
      {/* Floating Emojis */}
      {['🎂', '🎈', '🎁', '🎉', '🎊', '🕯️', '🌟', '💖'].map((emoji, index) => {
        const initialX = Math.random() * dimensions.width;
        const animateX = Math.random() * dimensions.width;
        
        return (
          <motion.div
            key={`emoji-${index}`}
            className="absolute text-2xl"
            initial={{
              x: initialX,
              y: dimensions.height + 50,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: -50,
              rotate: Math.random() * 360,
              opacity: [0, 1, 1, 0],
              x: animateX,
            }}
            transition={{
              duration: Math.random() * 8 + 12,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {emoji}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}