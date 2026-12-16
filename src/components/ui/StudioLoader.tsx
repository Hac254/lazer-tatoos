import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioConfig';

interface StudioLoaderProps {
  onLoaded: () => void;
}

export const StudioLoader: React.FC<StudioLoaderProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setReadyToEnter(true);
          return 100;
        }
        const increment = Math.floor(Math.random() * 25) + 15;
        return Math.min(prev + increment, 100);
      });
    }, 110);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      onLoaded();
    }, 600);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] bg-studio-950 flex flex-col items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-gold/5 blur-[160px] pointer-events-none" />
          <div className="absolute w-[350px] h-[350px] rounded-full bg-crimson/5 blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full space-y-6 sm:space-y-8">
            
            {/* Official Logo Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-gold/50 shadow-glow-gold/30 p-1 bg-black/60 flex items-center justify-center"
            >
              <img
                src={STUDIO_CONFIG.logoUrl}
                alt="LAZER TATTOOS"
                className="w-full h-full object-cover rounded-full"
              />
            </motion.div>

            {/* Wordmark */}
            <div className="space-y-2">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-headline text-5xl sm:text-6xl tracking-[0.1em] text-white uppercase leading-none"
              >
                {STUDIO_CONFIG.brandName}
              </motion.h1>
              
              <motion.p
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display text-xs uppercase tracking-[0.35em] text-metal-400 font-semibold"
              >
                Digital 3D Studio Experience
              </motion.p>
            </div>

            {/* Needle Gauge / Loading Bar */}
            <div className="w-full max-w-xs space-y-3">
              <div className="h-1.5 w-full bg-studio-800 rounded-full overflow-hidden border border-white/12 p-0.5">
                <motion.div
                  className="h-full bg-gradient-to-r from-gold via-gold-light to-gold rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-metal-400">
                <span className="flex items-center gap-1.5 text-gold">
                  <Sparkles className="w-3 h-3 animate-pulse" /> Calibrating Studio
                </span>
                <span>{progress}%</span>
              </div>
            </div>

            {/* Enter Button */}
            <div className="h-14 flex items-center justify-center">
              {readyToEnter && (
                <motion.button
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleEnter}
                  className="group px-8 py-3.5 rounded-full bg-gold hover:bg-gold-light text-accent-contrast font-display font-bold text-xs uppercase tracking-[0.25em] shadow-glow-gold/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Enter Studio</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              )}
            </div>

          </div>

          {/* Bottom Studio Location Anchor */}
          <div className="absolute bottom-6 text-[10px] uppercase tracking-[0.25em] text-metal-500 font-mono text-center px-4">
            {STUDIO_CONFIG.location.address}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
