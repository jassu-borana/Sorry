import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, MessageCircle, Mail } from 'lucide-react';
import { WELCOME_POINTS } from '../data';

interface WelcomeScreenProps {
  onForward: (buttonName: string) => void;
}

export default function WelcomeScreen({ onForward }: WelcomeScreenProps) {
  // Stagger container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: 'spring', stiffness: 100 }
    },
  };

  return (
    <div id="welcome-screen-container" className="flex flex-col items-center justify-center min-h-[75vh] px-4 relative z-10 w-full max-w-lg mx-auto py-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full backdrop-blur-xl bg-white/70 border border-pink-100 rounded-3xl p-5 md:p-8 shadow-[0_15px_40px_-15px_rgba(244,114,182,0.2)] text-center relative overflow-hidden"
      >
        {/* Soft floating background blobs */}
        <div className="absolute top-10 right-10 w-24 h-24 bg-pink-300/20 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-lavender-300/20 rounded-full blur-xl pointer-events-none" />

        {/* Playful Floating Badge */}
        <motion.div 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="inline-flex items-center gap-1 bg-gradient-to-r from-pink-100 to-rose-100 border border-pink-200 text-pink-600 px-3 py-1 rounded-full text-[10px] md:text-xs font-sans font-black tracking-wide uppercase shadow-sm mb-4"
        >
          <Sparkles className="w-3 h-3 animate-pulse text-rose-500" />
          Access Granted 😘
        </motion.div>

        {/* Beautiful Heading */}
        <h1 id="welcome-heading" className="text-2xl md:text-3xl font-sans font-black tracking-tight text-pink-800 leading-tight mb-2 select-none">
          Chalo Bacha ❤️
        </h1>
        <h2 className="text-lg md:text-xl font-sans font-medium text-pink-600 leading-normal max-w-sm mx-auto mb-6">
          Tumne guess kar liya... <br />
          <span className="font-bold text-rose-500">Mujhe pata tha tum kar logi 😘</span>
        </h2>

        {/* Cute Point List with custom animations */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2.5 mb-8 text-left max-w-md mx-auto"
        >
          {WELCOME_POINTS.map((point, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-start gap-3 p-2.5 rounded-xl bg-pink-50/50 border border-pink-100/50 shadow-sm backdrop-blur-md transition-all group hover:bg-white/80"
            >
              <div className="text-sm flex-shrink-0 pt-0.5 group-hover:scale-125 transition-transform duration-300">
                ⭐
              </div>
              <p className="text-xs md:text-sm font-sans font-semibold text-gray-750 leading-relaxed">
                {point}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Interactive Buttons (exactly 3 requested options) */}
        <div className="space-y-3 w-full max-w-xs mx-auto">
          {/* Button 1: Dil Ki Baat Suno */}
          <motion.button
            id="dil-ki-baat-btn"
            onClick={() => onForward('Dil Ki Baat Suno')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 py-2.5 md:py-3.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-sans font-bold text-xs md:text-sm cursor-pointer shadow-md shadow-pink-100/40 hover:from-pink-500 hover:to-rose-500 transition-all duration-300 group"
          >
            <Heart className="w-4 h-4 fill-current text-white/95 group-hover:scale-125 transition-transform" />
            Dil Ki Baat Suno ❤️
          </motion.button>

          {/* Button 2: Ek Choti Si Request */}
          <motion.button
            id="choti-request-btn"
            onClick={() => onForward('Ek Choti Si Request')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 py-2.5 md:py-3.5 rounded-xl bg-gradient-to-r from-lavender-400 to-purple-400 text-white font-sans font-bold text-xs md:text-sm cursor-pointer shadow-md shadow-lavender-100/40 hover:from-lavender-500 hover:to-purple-500 transition-all duration-300 group"
          >
            <MessageCircle className="w-4 h-4 text-white/95 group-hover:translate-x-1 transition-transform" />
            Ek Choti Si Request 🥺
          </motion.button>

          {/* Button 3: Mere Dil Ka Letter */}
          <motion.button
            id="dil-ka-letter-btn"
            onClick={() => onForward('Mere Dil Ka Letter')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 py-2.5 md:py-3.5 rounded-xl bg-gradient-to-r from-peach-300 to-rose-300 text-white font-sans font-bold text-xs md:text-sm cursor-pointer shadow-md shadow-peach-100/40 hover:from-peach-400 hover:to-rose-450 transition-all duration-300 group"
          >
            <Mail className="w-4 h-4 text-white/95 group-hover:rotate-6 transition-transform" />
            Mere Dil Ka Letter 💌
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
