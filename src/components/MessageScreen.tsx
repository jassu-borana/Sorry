import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { MAIN_MESSAGE_PARAGRAPHS } from '../data';

interface MessageScreenProps {
  onForward: () => void;
  selectedPath?: string;
}

export default function MessageScreen({ onForward, selectedPath }: MessageScreenProps) {
  const [showButton, setShowButton] = useState(false);

  // Stagger container for the paragraphs of the romantic letter
  const letterContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.35, // Deliberately slow and emotional pacing
        delayChildren: 0.2,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: 'easeOut' },
    },
  };

  return (
    <div id="message-screen-container" className="flex flex-col items-center justify-center min-h-[75vh] px-4 relative z-10 w-full max-w-2xl mx-auto py-4">
      {/* Decorative Envelope Seal top-effect */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="mb-4 z-20"
      >
        <div className="bg-pink-100 hover:bg-pink-200 text-pink-600 px-4 py-1.5 rounded-full border border-pink-200 flex items-center gap-1.5 text-xs font-sans font-bold shadow-md shadow-pink-100/30 backdrop-blur-md select-none">
          <Heart className="w-3.5 h-3.5 fill-current text-rose-500 animate-pulse" />
          <span>Opened via {selectedPath || "Mere Dil Se"} ❤️</span>
        </div>
      </motion.div>

      {/* Main Glass Letter Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="w-full backdrop-blur-2xl bg-white/75 border border-pink-100 rounded-3xl p-5 md:p-8 shadow-[0_20px_50px_-20px_rgba(244,114,182,0.2)] text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-32 h-32 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

        {/* Dynamic Warm Message Box with Custom Image Preview to build anticipation */}
        <div className="flex flex-col items-center gap-4 mb-4">
          {/* Heart icon separator */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-[1px] bg-pink-200" />
            <Heart className="w-4.5 h-4.5 text-pink-400 fill-pink-100 animate-bounce" />
            <div className="w-8 h-[1px] bg-pink-200" />
          </div>
        </div>

        {/* Staggered Paragraph Display */}
        <motion.div
          variants={letterContainerVariants}
          initial="hidden"
          animate="visible"
          onAnimationComplete={() => setShowButton(true)}
          className="space-y-3 text-center leading-relaxed font-sans max-w-xl mx-auto py-1"
        >
          {MAIN_MESSAGE_PARAGRAPHS.map((para, index) => {
            const isHeading = index === 0;
            const isClosing = para.includes('Love You') || para.includes('You are the best') || para.includes('TUM pasand ho');

            return (
              <motion.p
                key={index}
                variants={lineVariants}
                className={`transition-all duration-300 font-sans ${
                  isHeading
                    ? 'text-2xl md:text-3xl font-black text-pink-700 tracking-tight mb-2'
                    : isClosing
                      ? 'text-base md:text-lg font-black bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent py-0.5'
                      : 'text-xs md:text-sm text-gray-750 font-semibold'
                }`}
              >
                {para}
              </motion.p>
            );
          })}
        </motion.div>

        {/* Embedded Memory Popup between screens representing a mini heart warming card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-6 p-3.5 rounded-2xl bg-gradient-to-tr from-pink-50 via-white to-pink-50 border border-pink-100/60 shadow-md max-w-xs mx-auto relative group hover:shadow-lg transition-shadow duration-300 pointer-events-auto"
        >
          <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-pink-400 text-white flex items-center justify-center font-bold text-xs shadow-md animate-pulse">
            🥰
          </div>
          <div className="flex items-center gap-3 text-left">
            <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-pink-100 shadow-sm flex-shrink-0 relative">
              {/* Image with default placeholder container */}
              <img
                src="1.jpg"
                alt="Memory preview"
                className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                onError={(e) => {
                  // Fallback beautiful heart drawing if image is missing
                  e.currentTarget.style.display = 'none';
                  const fb = e.currentTarget.parentElement?.querySelector('.image-fallback-badge');
                  if (fb) fb.classList.remove('hidden');
                }}
              />
              <div className="image-fallback-badge hidden absolute inset-0 bg-gradient-to-tr from-rose-300 to-pink-300 flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-current animate-pulse" />
              </div>
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-[10px] text-pink-500 font-sans font-black uppercase tracking-wider">A Chotu Memory Popup</p>
              <p className="text-xs text-gray-700 font-black font-sans leading-tight mt-0.5 truncate">"Apni sabse cute photos bacha..."</p>
              <p className="text-[10px] text-gray-550 font-sans font-semibold mt-0.5">Ready for the Memory Wall? 😉</p>
            </div>
          </div>
        </motion.div>

        {/* Transition Navigation Button */}
        <div className="mt-6 flex justify-center">
          <AnimatePresence>
            {showButton && (
              <motion.button
                id="message-continue-btn"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={onForward}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-400 via-rose-500 to-rose-500 text-white font-sans font-bold text-xs md:text-sm cursor-pointer shadow-md shadow-pink-100/40 hover:shadow-pink-300/50 transition-all duration-300"
              >
                <span>Hamari Memory Wall Dekho ❤️</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
