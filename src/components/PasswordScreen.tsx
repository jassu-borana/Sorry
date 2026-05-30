import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Heart, CheckCircle, AlertCircle } from 'lucide-react';

interface PasswordScreenProps {
  onSuccess: () => void;
  playHeartSound?: () => void;
}

export default function PasswordScreen({ onSuccess, playHeartSound }: PasswordScreenProps) {
  const [password, setPassword] = useState('');
  const [errorCount, setErrorCount] = useState(0);
  const [showError, setShowError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPass = password.trim().toLowerCase();

    if (cleanPass === 'bacha') {
      setIsSuccess(true);
      setShowError(false);
      if (playHeartSound) playHeartSound();
      
      // Delay transitioning slightly to show the beautiful success animation
      setTimeout(() => {
        onSuccess();
      }, 1800);
    } else {
      setErrorCount((prev) => prev + 1);
      setShowError(true);
      
      // Reset shaking or error after some time if she wants to retarget
      const inputEl = document.getElementById('password-input');
      if (inputEl) {
        inputEl.classList.add('animate-shake');
        setTimeout(() => {
          inputEl.classList.remove('animate-shake');
        }, 500);
      }
    }
  };

  return (
    <div id="password-screen-container" className="flex flex-col items-center justify-center min-h-[75vh] px-4 py-4 relative z-10 w-full max-w-sm mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full backdrop-blur-xl bg-white/60 border border-pink-100 rounded-3xl p-5 md:p-8 shadow-[0_12px_40px_-15px_rgba(244,114,182,0.2)] text-center relative overflow-hidden"
      >
        {/* Soft glowing ambient circle inside glass card */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-pink-200/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-lavender-200/30 rounded-full blur-2xl pointer-events-none" />

        {/* Lock / Heart Icon header */}
        <div className="relative mb-5 inline-flex">
          <motion.div
            animate={isSuccess ? { scale: [1, 1.3, 1.15], rotate: [0, 360, 360] } : { scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: isSuccess ? 0 : Infinity, repeatType: "reverse" }}
            className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shadow-lg relative z-15 ${
              isSuccess 
                ? 'bg-gradient-to-tr from-pink-400 to-rose-400 text-white shadow-rose-300/50' 
                : 'bg-white text-pink-400 border border-pink-100 shadow-pink-100/50'
            }`}
          >
            {isSuccess ? <Heart className="w-8 h-8 md:w-10 md:h-10 fill-current" /> : <Lock className="w-6 h-6 md:w-8 md:h-8" />}
          </motion.div>
          
          {/* Subtle floating circles */}
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-300 rounded-full animate-bounce" />
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-lavender-300 rounded-full animate-ping" />
        </div>

        {/* Heading Translation of Screen 1 instructions */}
        <h1 id="password-screen-title" className="text-2xl md:text-3xl font-sans font-black tracking-tight text-pink-700 mb-2">
          Welcome Bacha ❤️
        </h1>
        <p className="text-sm md:text-base text-gray-600 mb-6 leading-relaxed font-sans px-2">
          Andar aana hai toh ek secret word guess karna padega. 😉
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div className="relative">
            <input
              id="password-input"
              type="text"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (showError) setShowError(false);
              }}
              disabled={isSuccess}
              placeholder="Type password here..."
              className={`w-full py-2.5 md:py-3.5 px-4 md:px-6 rounded-2xl bg-white/85 border text-center font-sans font-bold text-base md:text-lg text-pink-700 placeholder-pink-200 focus:outline-none transition-all duration-300 ${
                isSuccess
                  ? 'border-emerald-400 focus:ring-4 focus:ring-emerald-100 text-emerald-700'
                  : showError
                    ? 'border-rose-400 focus:ring-4 focus:ring-rose-100 focus:border-rose-400'
                    : 'border-pink-100 focus:ring-4 focus:ring-pink-100 focus:border-pink-400 focus:shadow-[0_0_15px_rgba(244,114,182,0.15)] shadow-inner'
              }`}
            />
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500"
              >
                <CheckCircle className="w-5 h-5 fill-emerald-50" />
              </motion.div>
            )}
          </div>

          <p className="text-[11px] md:text-xs text-pink-500 font-sans font-semibold flex items-center justify-center gap-1 bg-pink-50/50 py-2 px-3 rounded-xl border border-pink-100/30">
            <span>Hint:</span> Hamare rishte se juda hua ek 5-letter word hai 😉
          </p>

          <button
            id="password-submit-btn"
            type="submit"
            disabled={isSuccess || !password.trim()}
            className={`w-full py-3 md:py-4 rounded-2xl font-sans font-bold text-sm md:text-base transition-all duration-300 shadow-md ${
              isSuccess
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white cursor-not-allowed shadow-emerald-200/50'
                : password.trim()
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white cursor-pointer active:scale-[0.98] shadow-pink-200/50 hover:shadow-lg'
                  : 'bg-pink-100 text-pink-300 cursor-not-allowed shadow-none'
            }`}
          >
            {isSuccess ? 'Opening with love... ❤️' : 'Let Me In ❤️'}
          </button>
        </form>

        {/* Dynamic and Beautiful Error and Success Animation displays */}
        <AnimatePresence mode="wait">
          {showError && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-4 rounded-2xl bg-rose-50/90 border border-rose-100 text-rose-700 text-sm leading-relaxed text-center shadow-sm relative z-20"
            >
              <AlertCircle className="w-5 h-5 mx-auto mb-1.5 text-rose-500" />
              <strong className="block text-rose-800 font-bold mb-1">Areee Bacha 😭</strong>
              <p className="font-sans font-medium text-rose-700">
                Itna bhi nahi jaanti mujhe?
              </p>
              <p className="font-sans font-medium text-rose-700 mt-1">
                Koi baat nahi, ek aur try karo.
              </p>
              <p className="text-xs text-rose-600 mt-2 italic border-t border-rose-100/50 pt-2 font-sans font-medium">
                "Waise bhi tumhare bina meri life ka password complete nahi hota ❤️"
              </p>
            </motion.div>
          )}

          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm font-sans font-semibold shadow-sm flex items-center justify-center gap-1.5"
            >
              🎉 Yayy! Sahi password! Sparkles are on the way! ✨
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Decorative cute bottom message */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        className="mt-6 text-xs text-gray-500 font-sans tracking-wide text-center"
      >
        🔒 Safe & Private • Sirf Tumhare Liye Made with ❤️
      </motion.p>
    </div>
  );
}
