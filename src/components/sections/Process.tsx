import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareText, PenTool, Flame, ShieldCheck, CheckCircle } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { PROCESS_STEPS } from '../../data/processData';

export const Process: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquareText':
        return <MessageSquareText className="w-6 h-6 text-gold" />;
      case 'PenTool':
        return <PenTool className="w-6 h-6 text-gold" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-gold" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-gold" />;
      default:
        return <CheckCircle className="w-6 h-6 text-gold" />;
    }
  };

  return (
    <section id="process" className="relative py-24 md:py-32 bg-studio-950 overflow-hidden border-t border-white/12">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="The Client Journey"
          subtitle="Our Process"
          title="From Concept to Tattoo Session"
          description="A structured four-phase process for consultation, custom design preparation, the inking session, and aftercare guidance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-gold/10 via-gold/40 to-gold/10 -translate-y-12 pointer-events-none z-0" />

          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="relative z-10 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-studio-900/80 border border-white/12 hover:border-gold/50 backdrop-blur-xl transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10 group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-studio-950 border border-white/12 group-hover:border-gold/60 group-hover:bg-gold/10 flex items-center justify-center transition-colors duration-300 shadow-inner">
                    {getIcon(step.iconName)}
                  </div>

                  <span className="font-headline text-4xl font-bold text-white/20 group-hover:text-gold/40 transition-colors">
                    {step.number}
                  </span>
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold block mb-1 font-display">
                  Phase {step.number}
                </span>

                <h3 className="font-headline text-2xl uppercase tracking-wide text-white mb-1">
                  {step.title}
                </h3>

                <p className="text-xs uppercase tracking-wider text-metal-400 font-display font-medium mb-4">
                  {step.tagline}
                </p>

                <p className="text-metal-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                  {step.description}
                </p>

                <div className="space-y-2 pt-4 border-t border-white/12">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-metal-300">
                      <span className="text-gold font-bold mt-0.5">•</span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between text-xs font-sans">
                <span className="text-metal-500 uppercase tracking-wider text-[10px] font-display">Duration</span>
                <span className="text-metal-200 font-medium">{step.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-6 sm:p-8 rounded-2xl bg-studio-900/60 border border-white/12 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-gold" />
            </div>
            <div>
              <h4 className="font-headline text-2xl uppercase tracking-wide text-white">Clean Studio Environment</h4>
              <p className="text-xs sm:text-sm text-metal-400 font-sans">
                Single-use disposable cartridge needles and sanitized workstation for every session.
              </p>
            </div>
          </div>

          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('book');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 rounded-full bg-white/5 hover:bg-gold hover:text-accent-contrast text-white border border-white/12 hover:border-gold font-display text-xs uppercase tracking-[0.2em] font-semibold transition-all whitespace-nowrap cursor-pointer"
          >
            Schedule Consultation
          </a>
        </motion.div>

      </div>
    </section>
  );
};
