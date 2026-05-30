import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Star, RefreshCw } from 'lucide-react';

interface FinalScreenProps {
  onRestart?: () => void;
}

export default function FinalScreen({ onRestart }: FinalScreenProps) {
  const [smiled, setSmiled] = useState(false);
  const [angryCount, setAngryCount] = useState(0);
  const [btnPosition, setBtnPosition] = useState({ x: 0, y: 0 });

  // Playful dodge movement for the "Gussa Hu" button
  const handleAngryHover = () => {
    // Generate random offsets to move the button playfully
    const randomX = (Math.random() - 0.5) * 160;
    const randomY = (Math.random() - 0.5) * 80;
    setBtnPosition({ x: randomX, y: randomY });
    setAngryCount((prev) => prev + 1);
  };

  const getAngryButtonLabel = () => {
    if (angryCount === 0) return 'Abhi bhi thoda gussa hu 😤';
    if (angryCount === 1) return 'Aree maan jao na...';
    if (angryCount === 2) return 'Plsss bacha, sachi sorry';
    if (angryCount === 3) return 'Bacha gussa thik nahi h';
    return 'Chalo bas smile kar do! 😘';
  };

  return (
    <div id="final-screen-container" className="flex flex-col items-center justify-center min-h-[75vh] px-4 relative z-10 w-full max-w-sm mx-auto py-4">
      {/* Sparkles element */}
      <div className="absolute -top-10 left-12 w-20 h-20 bg-pink-100/40 rounded-full blur-xl animate-pulse" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, type: 'spring', damping: 20 }}
        className="w-full backdrop-blur-2xl bg-white/75 border border-pink-100 rounded-3xl p-5 md:p-8 shadow-[0_20px_50px_-15px_rgba(244,114,182,0.25)] text-center relative overflow-hidden"
      >
        {/* Absolute visual glows */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-pink-200/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-peach-100/25 rounded-full blur-3xl pointer-events-none" />

        {/* Pulsating Big Central Heart Logo */}
        <div className="relative mb-4 inline-block">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-400 to-rose-455 text-white flex items-center justify-center shadow-md shadow-pink-200/50 mx-auto"
          >
            <Heart className="w-8 h-8 fill-current animate-pulse text-white/95" />
          </motion.div>
          <div className="absolute -top-1 -right-1">
            <Sparkles className="w-5 h-5 text-yellow-400 animate-spin" />
          </div>
        </div>

        {/* Core Heart Warming Message block exactly per user guidelines */}
        <h1 id="final-heading" className="text-xl md:text-2xl font-sans font-black bg-gradient-to-r from-pink-700 via-rose-600 to-pink-850 bg-clip-text text-transparent mb-4 select-none leading-tight">
          Bacha ❤️
        </h1>

        <div className="space-y-3 text-gray-700 font-sans font-semibold text-xs md:text-sm tracking-wide leading-relaxed max-w-xs mx-auto mb-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg font-black text-rose-500 italic"
          >
            "Sorry..."
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Bas itna hi kehna tha.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-pink-50/50 py-2 px-3.5 rounded-xl border border-pink-100/30 font-semibold text-gray-850 shadow-sm"
          >
            Agar possible हो toh <span className="text-pink-650 font-bold decoration-pink-300 underline decoration-wavy underline-offset-2">thoda sa smile kar do</span>. 😊
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-[10px] md:text-xs text-gray-500 font-medium"
          >
            Kyuki tumhari smile hi meri sabse favourite cheez hai.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-base font-bold bg-gradient-to-r from-pink-650 to-rose-650 bg-clip-text text-transparent pt-1 leading-snug"
          >
            Love You Loy Bacha ❤️ <br />
            <span className="text-[10px] font-black tracking-widest text-pink-500 uppercase mt-0.5 block">Forever & Always 💖</span>
          </motion.div>
        </div>

        {/* Dynamic Interactive Panel based on Smile action */}
        <AnimatePresence mode="wait">
          {!smiled ? (
            <motion.div
              key="interaction-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-3"
            >
              {/* Smile Confirmation button (triggers magical state display!) */}
              <motion.button
                id="yes-smiling-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSmiled(true)}
                className="w-full max-w-xs mx-auto py-2.5 rounded-xl bg-gradient-to-r from-pink-400 via-rose-500 to-rose-500 text-white font-sans font-bold text-xs md:text-sm cursor-pointer shadow-md shadow-pink-105/30 hover:shadow-pink-300/40 transition-all duration-300 flex items-center justify-center gap-1"
              >
                <span>Haan, Maine Smile Kar Diya! 🥺❤️</span>
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </motion.button>

              {/* Playful fleeing button */}
              <div className="h-10 relative flex items-center justify-center">
                <motion.button
                  id="still-angry-btn"
                  onMouseEnter={handleAngryHover}
                  onClick={angryCount >= 4 ? () => setSmiled(true) : handleAngryHover}
                  animate={{ x: btnPosition.x, y: btnPosition.y }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="px-4 py-1.5 rounded-lg border border-pink-100 text-pink-500 font-sans font-bold text-xs bg-white/80 hover:bg-pink-50 hover:border-pink-200 transition-colors shadow-sm select-none whitespace-nowrap cursor-pointer absolute"
                >
                  {getAngryButtonLabel()}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            /* Celebration bloomed screen card overlay */
            <motion.div
              key="celebration-panel"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 shadow-inner relative max-w-sm mx-auto overflow-hidden text-center"
            >
              <div className="absolute top-0 right-0 w-12 h-12 bg-emerald-250/10 rounded-full blur-md" />
              
              <div className="inline-flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-md text-emerald-500 mb-2 animate-bounce">
                <Star className="w-5 h-5 fill-current text-emerald-400" />
              </div>

              <h2 className="text-base font-sans font-black text-emerald-800 leading-tight">
                Mera Pyara Bacha Maan Gaya! 😘
              </h2>
              <p className="text-xs font-sans font-semibold text-emerald-700 mt-1 pb-1 leading-relaxed">
                Thank you so much! Tumhari ye smile hi meri poori duniya hai bacha. Main promise karta hu ki aage se kabhi tumhe hurt nahi hone dunga! Love you loy ❤️
              </p>

              {/* Reset to see memories again support */}
              {onRestart && (
                <button
                  onClick={onRestart}
                  className="mt-3.5 text-[10px] text-pink-500 hover:text-pink-600 font-sans font-bold flex items-center gap-1 mx-auto transition-colors focus:outline-none"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Start website from beginning</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
