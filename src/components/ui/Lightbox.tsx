import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Tag, MapPin } from 'lucide-react';
import { PortfolioItem } from '../../data/portfolioData';

interface LightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onBookThisStyle?: (styleTitle: string) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, onClose, onBookThisStyle }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-studio-950/92 backdrop-blur-2xl transition-opacity"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-studio-900 border border-white/12 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-studio-950/80 text-metal-300 hover:text-white border border-white/12 hover:border-gold transition-colors focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:w-1/2 bg-studio-950 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-white/12 relative overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-gold/5 via-transparent to-transparent pointer-events-none" />
              <img
                src={item.imageUrl}
                alt={item.title}
                className="max-h-[50vh] md:max-h-[70vh] w-auto object-contain rounded-lg shadow-2xl"
              />
            </div>

            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-gold/10 text-gold border border-gold/30 mb-3">
                  {item.categoryLabel}
                </div>

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-metal-300 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/12 mb-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gold shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-metal-400">Placement</div>
                      <div className="text-sm font-medium text-white">{item.placement}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gold shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-metal-400">Duration</div>
                      <div className="text-sm font-medium text-white">{item.sessionTime}</div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-xs uppercase tracking-wider text-metal-400 mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-gold" /> Style Attributes
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/12 text-metal-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/12 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    onClose();
                    if (onBookThisStyle) onBookThisStyle(item.title);
                    const bookingEl = document.getElementById('book');
                    if (bookingEl) {
                      bookingEl.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      navigate('/booking');
                    }
                  }}
                  className="flex-1 py-3 px-5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-accent-contrast font-bold font-display uppercase text-xs tracking-widest text-center hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer cta-glow focus-visible:ring-2 focus-visible:ring-accent-hover"
                >
                  <Calendar className="w-4 h-4" /> Book Similar Custom Piece
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
