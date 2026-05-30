import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { ScreenState } from './types';
import HeartRain from './components/HeartRain';
import PasswordScreen from './components/PasswordScreen';
import WelcomeScreen from './components/WelcomeScreen';
import MessageScreen from './components/MessageScreen';
import MemoryGallery from './components/MemoryGallery';
import FinalScreen from './components/FinalScreen';

// Our one special romantic background song (lives in /public/song.mp3)
const SONG_URL = '/song.mp3';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('password');
  const [selectedPath, setSelectedPath] = useState('');

  // Background song audio state
  const [audioEnabled, setAudioEnabled] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Create the audio instance once and try to autoplay as soon as the site opens
  useEffect(() => {
    const audio = new Audio(SONG_URL);
    audio.loop = true;
    audio.volume = 0.45; // Sweet cozy volume level
    audioRef.current = audio;

    // Attempt instant autoplay on load. Most browsers block this until the
    // user interacts, so enableAndPlayAudio() below also retries on any tap/click.
    audio.play()
      .then(() => setAudioEnabled(true))
      .catch(() => setAudioEnabled(false));

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Attempt playing when user interacts with anything on screen
  const enableAndPlayAudio = () => {
    if (audioRef.current && !audioEnabled) {
      audioRef.current.play()
        .then(() => {
          setAudioEnabled(true);
        })
        .catch((err) => {
          console.log('Autoplay request interactive bypass trigger:', err);
        });
    }
  };

  // Listen to any page touch/click to trigger soft audio backup play
  useEffect(() => {
    window.addEventListener('click', enableAndPlayAudio);
    window.addEventListener('touchstart', enableAndPlayAudio);
    window.addEventListener('keydown', enableAndPlayAudio);
    return () => {
      window.removeEventListener('click', enableAndPlayAudio);
      window.removeEventListener('touchstart', enableAndPlayAudio);
      window.removeEventListener('keydown', enableAndPlayAudio);
    };
  }, []);

  // Quick sound chime effect
  const playHeartSound = () => {
    try {
      const ContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!ContextClass) return;
      const ctx = new ContextClass();
      const t = ctx.currentTime;
      const notes = [65, 72, 79];
      notes.forEach((note, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const freq = Math.pow(2, (note - 69) / 12) * 440;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.12);
        gain.gain.setValueAtTime(0, t + i * 0.12);
        gain.gain.linearRampToValueAtTime(0.06, t + i * 0.12 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t + i * 0.12);
        osc.stop(t + i * 0.12 + 0.9);
      });
    } catch (e) {
      // Ignored
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (audioEnabled) {
      audioRef.current.pause();
      setAudioEnabled(false);
    } else {
      audioRef.current.play()
        .then(() => setAudioEnabled(true))
        .catch(() => setAudioEnabled(false));
    }
  };

  // Screen transition handlers
  const handlePasswordSuccess = () => {
    enableAndPlayAudio();
    setScreen('welcome');
  };

  const handleWelcomeForward = (pathSelected: string) => {
    playHeartSound();
    setSelectedPath(pathSelected);
    setScreen('message');
  };

  const handleMessageForward = () => {
    playHeartSound();
    setScreen('gallery');
  };

  const handleGalleryForward = () => {
    playHeartSound();
    setScreen('final');
  };

  const handleRestart = () => {
    playHeartSound();
    setScreen('password');
    setSelectedPath('');
  };

  // Helper to render cute navigation hearts depending on current step
  const renderHeartStatus = () => {
    const screens: ScreenState[] = ['password', 'welcome', 'message', 'gallery', 'final'];
    const currentIdx = screens.indexOf(screen);
    return (
      <div id="navigation-progress" className="flex items-center gap-1.5 md:gap-2 select-none">
        {screens.map((s, idx) => (
          <motion.div
            key={s}
            animate={{
              scale: idx === currentIdx ? [1, 1.25, 1] : 1,
              opacity: idx <= currentIdx ? 1 : 0.35,
            }}
            transition={{
              repeat: idx === currentIdx ? Infinity : 0,
              repeatType: 'reverse',
              duration: 1.5,
            }}
            className="transition-colors duration-500"
          >
            <Heart
              className={`w-4 h-4 md:w-5 md:h-5 fill-current ${
                idx <= currentIdx ? 'text-rose-500 drop-shadow-[0_0_4px_rgba(244,114,182,0.6)]' : 'text-gray-300'
              }`}
            />
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div
      id="app-root-viewport"
      className="relative min-h-screen w-full bg-romantic-drift text-gray-800 flex flex-col justify-between overflow-x-hidden select-none"
    >
      {/* Background heart cascade */}
      <HeartRain />

      {/* Header bar hosting volume toggles and progress status */}
      <header className="relative z-30 w-full max-w-6xl mx-auto px-4 py-4 md:py-6 flex items-center justify-between pointer-events-auto">
        {/* Adorable Logo / Title */}
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/50 backdrop-blur-md flex items-center justify-center border border-pink-100 shadow-sm"
          >
            <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-pink-500" />
          </motion.div>
          <span className="font-sans font-black text-pink-700 text-xs md:text-sm tracking-tight hidden sm:inline-block animate-love-pulse">
            Sorry Bacha 🥺❤️
          </span>
        </div>

        {/* Dynamic heart dots indicators */}
        {renderHeartStatus()}

        {/* Ambient music play / mute control */}
        <div className="flex items-center gap-2 relative">
          {/* Gentle nudge if the browser is holding the song until a tap */}
          {!audioEnabled && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: [0, 1, 1, 0], y: [0, -4, -4, 0] }}
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 1 }}
              className="absolute right-12 bg-pink-100 text-pink-600 border border-pink-200 text-[10px] font-sans font-bold px-2 py-1 rounded-lg shadow-sm whitespace-nowrap"
            >
              Tap kahin bhi, gaana chalu ho jayega 🎵
            </motion.div>
          )}

          {/* Master audio play/mute switch */}
          <motion.button
            onClick={toggleAudio}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-sm backdrop-blur-md ${
              audioEnabled
                ? 'bg-pink-100/80 border-pink-200 text-pink-600 shadow-pink-100/50'
                : 'bg-white/70 border-pink-100 text-gray-400'
            }`}
            title={audioEnabled ? 'Mute cozy romantic bgm' : 'Unmute cozy romantic bgm'}
          >
            {audioEnabled ? <Volume2 className="w-4.5 h-4.5 animate-pulse text-rose-500" /> : <VolumeX className="w-4.5 h-4.5" />}
          </motion.button>
        </div>
      </header>

      {/* Main presentation content zone with buttery smooth AnimatePresence transition */}
      <main className="relative z-20 flex-grow flex items-center justify-center py-6 w-full pointer-events-auto">
        <AnimatePresence mode="wait">
          {screen === 'password' && (
            <motion.div
              key="password"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full flex justify-center"
            >
              <PasswordScreen
                onSuccess={handlePasswordSuccess}
                playHeartSound={playHeartSound}
              />
            </motion.div>
          )}

          {screen === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full flex justify-center"
            >
              <WelcomeScreen onForward={handleWelcomeForward} />
            </motion.div>
          )}

          {screen === 'message' && (
            <motion.div
              key="message"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="w-full flex justify-center"
            >
              <MessageScreen
                onForward={handleMessageForward}
                selectedPath={selectedPath}
              />
            </motion.div>
          )}

          {screen === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full flex justify-center"
            >
              <MemoryGallery onForward={handleGalleryForward} />
            </motion.div>
          )}

          {screen === 'final' && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="w-full flex justify-center"
            >
              <FinalScreen onRestart={handleRestart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative ultra subtle bottom disclaimer matching premium branding standards */}
      <footer className="relative z-30 py-6 text-center text-xs text-pink-400 font-sans font-medium tracking-wide">
        <p className="select-none h-6">
          {screen === 'final' ? 'Tumhare smile me meri poori jannat basti hai, Bacha ❤️' : 'Bacha, Maan Jao Na Pls... 🥺'}
        </p>
      </footer>
    </div>
  );
}
