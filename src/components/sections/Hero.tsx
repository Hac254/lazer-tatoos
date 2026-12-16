import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Calendar, MapPin } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioConfig';
import { Button } from '../common/Button';
import { StudioCanvas } from '../3d/StudioCanvas';

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBook = () => {
    if (location.pathname === '/') {
      const el = document.getElementById('book');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/booking');
  };

  const handleExplore = () => {
    if (location.pathname === '/') {
      const el = document.getElementById('about');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/about');
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 flex items-center justify-center overflow-hidden bg-studio-950"
    >
      {/* Background Volumetric Glows */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gold/10 rounded-full blur-[120px] sm:blur-[160px] pointer-events-none" />
      <div className="absolute top-2/3 right-4 sm:right-10 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-crimson/5 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />
      
      <div className="absolute inset-0 bg-noise opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Brand & Editorial Hierarchy */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            
            {/* Studio Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 mb-4 sm:mb-5 rounded-full bg-studio-900/90 border border-gold/30 backdrop-blur-xl shadow-glow-gold/10"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-gold font-display font-semibold">
                Studio & Custom Tattoo Art
              </span>
            </motion.div>

            {/* Brand Title: ARUN TATTOOS */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase tracking-[0.04em] leading-[0.92] mb-2 sm:mb-3"
            >
              <span className="block">{STUDIO_CONFIG.brandName}</span>
              <span className="text-gold-gradient block font-editorial italic text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-1.5 tracking-normal normal-case">
                "{STUDIO_CONFIG.tagline}"
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-display text-xs sm:text-sm md:text-base font-semibold text-metal-300 tracking-[0.2em] uppercase mb-3 sm:mb-4"
            >
              {STUDIO_CONFIG.subheadline}
            </motion.p>

            {/* Factual Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-metal-400 text-xs sm:text-sm max-w-xl leading-relaxed mb-6 sm:mb-8 font-sans"
            >
              Specializing in custom tattoos, single-needle fine line work, bold blackwork, realism, and cover-ups. In-person tattoo sessions and consultations are conducted by appointment.
            </motion.p>

            {/* CTA Buttons: BOOK A SESSION & EXPLORE ARUN TATTOOS */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10"
            >
              <Button
                variant="gold"
                size="lg"
                onClick={handleBook}
                icon={<Calendar className="w-4 h-4" />}
                className="w-full sm:w-auto text-xs sm:text-sm tracking-[0.2em] font-display"
              >
                BOOK A SESSION
              </Button>

              <button
                onClick={handleExplore}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-studio-900/90 hover:bg-studio-850 text-white hover:text-gold border border-white/20 hover:border-gold/50 font-display font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-black/40"
              >
                <span>EXPLORE LAZER TATTOOS</span>
                <ArrowRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Studio Location Anchor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex items-center gap-2 pt-4 sm:pt-5 border-t border-white/12 text-xs text-metal-400 font-sans"
            >
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <span>{STUDIO_CONFIG.location.address}</span>
            </motion.div>

          </div>

          {/* Right Column: 3D Working Tattoo Machine & Workstation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-6 relative flex items-center justify-center w-full"
          >
            <div className="w-full relative">
              <StudioCanvas />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
