import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, ZoomIn, Upload, X, Sparkles, Image, Check } from 'lucide-react';
import { DEFAULT_MEMORIES, ROMANTIC_ILLUSTRATIONS, CUTE_CAPTIONS } from '../data';
import { MemoryItem } from '../types';

interface MemoryGalleryProps {
  onForward: () => void;
}

export default function MemoryGallery({ onForward }: MemoryGalleryProps) {
  const [memories, setMemories] = useState<MemoryItem[]>(DEFAULT_MEMORIES);
  const [activeImage, setActiveImage] = useState<MemoryItem | null>(null);
  const [failedImageIds, setFailedImageIds] = useState<Record<number, boolean>>({});
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle image load failure and trigger beautiful gradient romantic illustrations
  const handleImageError = (id: number) => {
    setFailedImageIds((prev) => ({ ...prev, [id]: true }));
  };

  // Handle Photo Upload
  const processFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result && typeof e.target.result === 'string') {
            const randomCaption = CUTE_CAPTIONS[Math.floor(Math.random() * CUTE_CAPTIONS.length)];
            const newItem: MemoryItem = {
              id: Date.now() + Math.random(),
              url: e.target.result,
              caption: randomCaption,
              isCustom: true,
            };
            setMemories((prev) => [newItem, ...prev]);
            setUploadSuccess(true);
            setTimeout(() => setUploadSuccess(false), 2500);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  // Stagger container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 15 },
    },
  };

  return (
    <div id="memory-gallery-container" className="relative z-10 w-full max-w-5xl mx-auto px-4 py-4">
      {/* Intro Header */}
      <div className="text-center max-w-xl mx-auto mb-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-1 bg-pink-50 border border-pink-100 text-pink-600 px-3 py-1 rounded-full text-[10px] md:text-xs font-sans font-black shadow-sm mb-3"
        >
          <Sparkles className="w-3 h-3 text-rose-450" />
          Hamari Pyari Moments 🌸
        </motion.div>
        
        <h2 className="text-2xl md:text-3xl font-sans font-black tracking-tight text-pink-800 leading-tight mb-2 select-none">
          Our Memory Wall ❤️
        </h2>
        
        <p className="text-xs md:text-sm text-gray-650 font-sans font-semibold px-2">
          Har ek photo me ek cute dastaan hai... Har image ko click karke bade size me zoom karo aur mere dil ka sukoon bano 😘
        </p>
      </div>

      {/* Drag & Drop Photo Upload Box */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-md mx-auto mb-6"
      >
        <div
          id="upload-drag-zone"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`relative border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all duration-300 backdrop-blur-md overflow-hidden ${
            isDragging
              ? 'border-pink-500 bg-pink-100/50 scale-[1.02]'
              : uploadSuccess
                ? 'border-emerald-500 bg-emerald-50/50'
                : 'border-pink-200 bg-white/50 hover:bg-white/85 hover:border-pink-400 shadow-sm'
          }`}
        >
          {/* Internal gradient sparks */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-pink-200/10 rounded-full blur-xl pointer-events-none" />

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            multiple
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center gap-2">
            {uploadSuccess ? (
              <motion.div
                initial={{ scale: 0.5, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-md animate-bounce"
              >
                <Check className="w-5 h-5" />
              </motion.div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-pink-50 text-pink-500 flex items-center justify-center shadow-sm border border-pink-100">
                <Upload className="w-5 h-5" />
              </div>
            )}

            <div>
              <p className="text-sm font-sans font-black text-gray-800">
                {uploadSuccess ? 'Bacha! Photo Upload Ho Gayi! 😘' : 'Mera Bacha Apni Photos Yahan Upload Karo'}
              </p>
              <p className="text-[10px] text-gray-500 font-sans font-bold mt-0.5">
                Drag & Drop files here, or <span className="text-pink-500 font-black hover:underline">browse computer</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* memory items: Fade in, Zoom popup, Floating hearts around, Glaas card, Soft glowing border */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10"
      >
        {memories.map((item, index) => {
          const isFailed = failedImageIds[item.id] || item.isCustom === false && !item.url;
          
          // Fallback illustration or dynamic preset matching
          const fallbackData = ROMANTIC_ILLUSTRATIONS[((item.id - 1) % 12) + 1] || ROMANTIC_ILLUSTRATIONS[1];

          return (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              className="relative rounded-2xl p-3 backdrop-blur-xl bg-white/60 border border-pink-100 shadow-md flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-[0_15px_30px_-10px_rgba(244,114,182,0.25)] hover:border-pink-300/50"
            >
              {/* Soft pink inner glow */}
              <div className="absolute top-1.5 left-1.5 right-1.5 bottom-1.5 rounded-[18px] border border-pink-50/30 pointer-events-none z-10" />

              {/* Memory Image Wrapper with nice aspect ratio */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-inner bg-pink-100/35 border border-pink-100 flex items-center justify-center group-hover:shadow-md transition-shadow">
                {isFailed ? (
                  /* Romantic Fallback Vector Illustration */
                  <div className={`w-full h-full bg-gradient-to-tr ${fallbackData.color} flex flex-col items-center justify-center p-4 text-white text-center relative`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_60%)]" />
                    <svg
                      viewBox="0 0 24 24"
                      className="w-12 h-12 opacity-90 drop-shadow-[0_4px_10px_rgba(0,0,0,0.1)] mb-2 fill-current text-white/90"
                      dangerouslySetInnerHTML={{ __html: fallbackData.svg }}
                    />
                    <p className="text-xs font-sans font-black tracking-wide bg-black/10 backdrop-blur-sm py-1 px-3 rounded-full select-none">
                      {fallbackData.title}
                    </p>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    onError={() => handleImageError(item.id)}
                  />
                )}

                {/* Lightbox Trigger Icon Action Overlay */}
                <div 
                  onClick={() => setActiveImage(item)}
                  className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-zoom-in flex items-center justify-center z-20 pointer-events-auto"
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-10 h-10 rounded-full bg-white/90 text-pink-600 flex items-center justify-center shadow-lg"
                  >
                    <ZoomIn className="w-4.5 h-4.5" />
                  </motion.div>
                </div>

                {/* Floating hearts corner badge inside photo card */}
                <div className="absolute top-2 right-2 bg-white/70 backdrop-blur-md py-0.5 px-2 rounded-full z-15 flex items-center gap-0.5 text-[9px] font-sans font-black text-rose-500 shadow-sm">
                  <Heart className="w-2.5 h-2.5 fill-current animate-ping text-rose-400" />
                  <span>Looy</span>
                </div>
              </div>

              {/* Caption Section */}
              <div className="p-2.5 pt-3 text-center relative">
                {/* Floating absolute small visual decorations on hover */}
                <p className="text-xs md:text-sm font-sans font-black bg-gradient-to-r from-pink-700 via-rose-600 to-pink-800 bg-clip-text text-transparent group-hover:scale-101 transition-transform duration-300 italic">
                  {item.caption}
                </p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <Heart className="w-2 h-2 fill-current text-rose-400 opacity-60" />
                  <span className="text-[9px] text-gray-400 font-sans tracking-tight font-bold">Hamara Pyaara Moment</span>
                  <Heart className="w-2 h-2 fill-current text-rose-400 opacity-60" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Button to Final Apology Screen */}
      <div className="flex justify-center">
        <motion.button
          id="gallery-continue-btn"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onForward}
          className="inline-flex items-center gap-1.5 px-8 py-3 rounded-xl bg-gradient-to-r from-pink-400 via-rose-500 to-rose-500 text-white font-sans font-bold text-xs md:text-sm cursor-pointer shadow-md shadow-pink-100/40 hover:shadow-rose-300/50 transition-all duration-300"
        >
          <span>Bacha, Ab Final Baat Suno 🥺</span>
          <Heart className="w-4 h-4 fill-current animate-pulse text-white" />
        </motion.button>
      </div>

      {/* Fullscreen popup (Lightbox) with romantic background and smooth transition */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 popup-lightbox-wrapper"
          >
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.3),transparent_70%)] animate-pulse" />

            {/* Close Button top-right */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all flex items-center justify-center cursor-pointer z-51 hover:scale-110"
              aria-label="Close image popup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Centered Lightbox Card overlay */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="relative z-10 w-full max-w-lg bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-2xl text-center flex flex-col items-center"
            >
              {/* Image presentation area */}
              <div className="relative w-full aspect-[4/3] max-h-[50vh] rounded-xl overflow-hidden bg-black/10 flex items-center justify-center border border-white/10">
                {failedImageIds[activeImage.id] || (!activeImage.url && !activeImage.isCustom) ? (
                  /* Fallback Illustration display in fullscreen */
                  <div className={`w-full h-full bg-gradient-to-tr ${
                    (ROMANTIC_ILLUSTRATIONS[((activeImage.id - 1) % 12) + 1] || ROMANTIC_ILLUSTRATIONS[1]).color
                  } flex flex-col items-center justify-center p-6 text-white relative`}>
                    <svg
                      viewBox="0 0 24 24"
                      className="w-16 h-16 mb-2 opacity-90 drop-shadow-md fill-current"
                      dangerouslySetInnerHTML={{
                        __html: (ROMANTIC_ILLUSTRATIONS[((activeImage.id - 1) % 12) + 1] || ROMANTIC_ILLUSTRATIONS[1]).svg
                      }}
                    />
                    <h3 className="text-lg font-sans font-black tracking-wide">
                      {(ROMANTIC_ILLUSTRATIONS[((activeImage.id - 1) % 12) + 1] || ROMANTIC_ILLUSTRATIONS[1]).title}
                    </h3>
                  </div>
                ) : (
                  <img
                    src={activeImage.url}
                    alt={activeImage.caption}
                    className="w-full h-full object-contain"
                  />
                )}
                
                {/* Visual float badge */}
                <div className="absolute bottom-2.5 left-2.5 bg-rose-500 text-white text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-md">
                  <Heart className="w-3 h-3 fill-current animate-pulse" />
                  <span>Only For My Bacha ❤️</span>
                </div>
              </div>

              {/* Captions space */}
              <div className="pt-4 pb-1 text-center text-white px-2">
                <p className="text-base md:text-lg font-sans font-black tracking-wide py-0.5 drop-shadow-md">
                   {activeImage.caption}
                </p>
                <p className="text-[10px] text-pink-300 font-sans tracking-wide font-medium mt-0.5">
                  💑 Safe locked in my heart's deep library forever
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
