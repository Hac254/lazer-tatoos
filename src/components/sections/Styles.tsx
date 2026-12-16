import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Clock, MapPin } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { TATTOO_STYLES } from '../../data/stylesData';
import { Button } from '../common/Button';

interface StylesProps {
  onSelectStyleForBooking?: (styleName: string) => void;
}

export const Styles: React.FC<StylesProps> = ({ onSelectStyleForBooking }) => {
  const navigate = useNavigate();

  const handleBookStyle = (styleName: string) => {
    if (onSelectStyleForBooking) {
      onSelectStyleForBooking(styleName);
    }
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/booking');
    }
  };

  return (
    <section id="styles" className="relative py-24 md:py-32 bg-studio-950/90 overflow-hidden border-t border-white/12">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Studio Services"
          subtitle="Tattoo Styles"
          title="Tattoo Disciplines & Services"
          description="Explore the tattoo styles offered at Lazer Ink Studio, from custom artwork to fine line work, blackwork, realism, and cover-ups."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TATTOO_STYLES.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-studio-900/60 border border-white/12 hover:border-gold/50 backdrop-blur-xl transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10 hover:-translate-y-1.5"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.accentColor} rounded-t-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-gold/10 text-gold border border-gold/20 font-display">
                    {style.badge}
                  </span>
                  <span className="font-headline text-lg text-metal-500">0{index + 1}</span>
                </div>

                <h3 className="font-headline text-3xl uppercase tracking-wide text-white group-hover:text-gold transition-colors duration-300 mb-1">
                  {style.name}
                </h3>
                
                <p className="text-xs uppercase tracking-wider text-metal-400 font-display font-medium mb-4">
                  {style.tagline}
                </p>

                <p className="text-metal-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                  {style.description}
                </p>

                <div className="space-y-2 mb-6 pt-4 border-t border-white/12">
                  {style.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-metal-300">
                      <Sparkles className="w-3 h-3 text-gold shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-black/40 border border-white/12 mb-6 text-xs">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-metal-400 flex items-center gap-1 mb-0.5 font-display">
                      <MapPin className="w-3 h-3 text-gold" /> Placement
                    </div>
                    <div className="text-metal-200 font-medium truncate">
                      {style.recommendedPlacement.slice(0, 2).join(', ')}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-metal-400 flex items-center gap-1 mb-0.5 font-display">
                      <Clock className="w-3 h-3 text-gold" /> Session
                    </div>
                    <div className="text-metal-200 font-medium truncate">
                      {style.sessionEstimate}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleBookStyle(style.name)}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 group-hover:bg-gold group-hover:text-accent-contrast text-white border border-white/12 group-hover:border-gold font-display text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Consult For {style.name}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-studio-900 via-studio-850 to-studio-900 border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-display font-semibold">Custom Inquiries</div>
            <h4 className="font-headline text-3xl sm:text-4xl uppercase tracking-wider text-white">Custom & Special Projects</h4>
            <p className="text-xs sm:text-sm text-metal-400 max-w-xl font-sans">
              Have a specific concept or design in mind? Schedule a direct consultation with lazer to discuss your ideas.
            </p>
          </div>

          <Button
            variant="gold"
            size="md"
            onClick={() => handleBookStyle('Custom Tattoos')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Request Custom Concept
          </Button>
        </motion.div>

      </div>
    </section>
  );
};
