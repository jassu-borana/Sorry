import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FloatingHeart } from '../types';

const HEART_COLORS = [
  'text-pink-300',
  'text-pink-400',
  'text-rose-300',
  'text-lavender-300',
  'text-peach-200',
  'text-indigo-200',
  'text-rose-400',
  'text-amber-200',
];

export default function HeartRain() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Generate initial set of floating elements
    const initialHearts: FloatingHeart[] = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 24 + 12, // 12px to 36px
      delay: Math.random() * 8,
      duration: Math.random() * 10 + 8, // 8s to 18s
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }));
    setHearts(initialHearts);

    // Periodically recycle hearts to keep it infinite and interactive
    const timer = setInterval(() => {
      setHearts((prev) => {
        const indexToReplace = Math.floor(Math.random() * prev.length);
        const updated = [...prev];
        updated[indexToReplace] = {
          id: Date.now() + Math.random(),
          x: Math.random() * 100,
          size: Math.random() * 24 + 12,
          delay: 0,
          duration: Math.random() * 10 + 8,
          color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
        };
        return updated;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div id="heart-rain-container" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '110vh', opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{
              y: '-15vh',
              opacity: [0, 0.8, 0.8, 0],
              scale: [0.6, 1, 1, 0.7],
              rotate: [0, 15, -15, 30],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            style={{
              position: 'absolute',
              left: `${heart.x}%`,
              width: heart.size,
              height: heart.size,
            }}
            className={`opacity-0 drop-shadow-[0_0_8px_rgba(244,114,182,0.4)] ${heart.color}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-full h-full"
            >
              <path d="M11.645 20.91l-.007-.003-.003-.001a.752.752 0 01-.703 0l-.003.001-.007.003-1.482-.815C4.34 17.405 2 14.14 2 10.36 2 6.847 4.7 4 8.04 4c1.88 0 3.593.933 4.61 2.386a.75.75 0 011.1 0C14.767 4.933 16.48 4 18.36 4 21.7 4 24 6.848 24 10.36c0 3.782-2.34 7.045-7.448 9.736l-1.482.815a.752.752 0 01-.703 0z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Decorative dreamy sparkles */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,rgba(253,244,245,0.7)] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-50/20 via-lavender-50/10 to-peach-50/20 mix-blend-overlay pointer-events-none" />
    </div>
  );
}
