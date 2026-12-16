import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const WebGLFallback: React.FC = () => {
  return (
    <div className="relative w-full h-[480px] sm:h-[540px] md:h-[620px] flex items-center justify-center p-6 select-none">
      {/* Ambient background glow */}
      <div className="absolute w-80 h-80 rounded-full bg-gold/15 blur-[90px]" />
      <div className="absolute w-60 h-60 rounded-full bg-crimson/15 blur-[70px]" />

      {/* 2.5D Stylized Metallic Machine Graphic */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-md w-full p-8 rounded-3xl bg-studio-900/80 border border-gold/30 backdrop-blur-2xl shadow-2xl text-center"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-gold/20 via-studio-800 to-studio-950 border border-gold/40 flex items-center justify-center shadow-glow-gold/20">
          <Sparkles className="w-10 h-10 text-gold animate-pulse" />
        </div>

        <h3 className="font-headline text-3xl font-bold uppercase text-white tracking-wider mb-2">
          Precision Tattoo Artistry
        </h3>
        
        <p className="text-metal-400 text-sm leading-relaxed mb-6">
          Custom tattoo concepts, single-use needle cartridges, and dedicated in-studio craftsmanship.
        </p>

        <div className="flex items-center justify-center gap-4 text-xs font-semibold text-metal-300">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/12 font-display uppercase tracking-wider text-[10px]">
            <ShieldCheck className="w-3.5 h-3.5 text-gold" /> Clean Studio
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/12 font-display uppercase tracking-wider text-[10px]">
            <Sparkles className="w-3.5 h-3.5 text-gold" /> Custom Inking
          </span>
        </div>
      </motion.div>
    </div>
  );
};
