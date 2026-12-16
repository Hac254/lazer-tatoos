import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Clock, MapPin, Sparkles, Image as ImageIcon } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../../data/portfolioData';
import { Lightbox } from '../ui/Lightbox';

interface FeaturedWorkProps {
  onBookThisStyle?: (styleTitle: string) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'custom-tattoos', label: 'Custom Tattoos' },
  { id: 'fine-line', label: 'Fine Line' },
  { id: 'blackwork', label: 'Blackwork' },
  { id: 'realism', label: 'Realism' },
  { id: 'cover-up', label: 'Cover Up' },
];

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onBookThisStyle }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArtwork, setSelectedArtwork] = useState<PortfolioItem | null>(null);
  const navigate = useNavigate();

  const filteredItems = selectedCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const handleCustomRequest = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/booking');
    }
  };

  return (
    <section id="work" className="relative py-24 md:py-32 bg-studio-950/95 overflow-hidden border-t border-white/12">
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Studio Gallery"
          subtitle="Client Portfolio"
          title="Tattoo Portfolio Archive"
          description="Explore tattoos created at Lazer Ink Studio. Each piece is designed for the client."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] font-display transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gold text-accent-contrast shadow-glow-gold/20 border border-gold-light font-bold'
                    : 'bg-studio-900/80 text-metal-300 hover:text-white border border-white/12 hover:border-gold/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 sm:p-16 text-center rounded-3xl bg-studio-900/40 border border-white/12 max-w-lg mx-auto my-6 space-y-4 shadow-2xl"
          >
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shadow-glow-gold/10">
              <ImageIcon className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.25em] text-gold font-display font-semibold">
                Studio Archive
              </div>
              <h3 className="font-headline text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white">
                GALLERY COMING SOON
              </h3>
            </div>

            <p className="text-metal-400 text-xs sm:text-sm leading-relaxed max-w-md mx-auto font-sans">
              Tattoo photos under this category will be updated here. lazer is available for consultations and appointments.
            </p>

            <div className="pt-2">
              <button
                onClick={handleCustomRequest}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold text-accent-contrast font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold-light transition-all cursor-pointer font-display"
              >
                <Sparkles className="w-3.5 h-3.5" /> Book Consultation
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            <AnimatePresence>
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedArtwork(item)}
                  className="group relative rounded-2xl bg-studio-900 border border-white/12 hover:border-gold/50 overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[3/4] bg-studio-950 overflow-hidden flex items-center justify-center">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-studio-950 via-studio-950/20 to-transparent opacity-85 group-hover:opacity-50 transition-opacity duration-300" />

                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-studio-950/80 backdrop-blur-md border border-white/12 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold font-display">
                      {item.categoryLabel}
                    </div>

                    <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-studio-950/80 backdrop-blur-md border border-white/12 flex items-center justify-center text-metal-300 group-hover:text-gold group-hover:border-gold transition-colors">
                      <Eye className="w-4 h-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 z-10">
                      <h3 className="font-headline text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white group-hover:text-gold transition-colors mb-1">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-3 text-xs text-metal-400">
                        <span className="flex items-center gap-1 font-sans">
                          <MapPin className="w-3 h-3 text-gold" /> {item.placement}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-sans">
                          <Clock className="w-3 h-3 text-gold" /> {item.sessionTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="mt-16 text-center">
          <p className="text-metal-400 text-xs sm:text-sm max-w-xl mx-auto mb-6 font-sans">
            Have a tattoo idea in mind? lazer creates custom designs tailored to your preferred style and placement.
          </p>
          <button
            onClick={handleCustomRequest}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold text-accent-contrast font-bold uppercase tracking-[0.25em] text-xs hover:brightness-110 shadow-glow-gold/20 transition-all font-display cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Request Custom Design
          </button>
        </div>

      </div>

      <Lightbox
        item={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onBookThisStyle={onBookThisStyle}
      />
    </section>
  );
};
