import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Palette, Sparkles, HeartHandshake, Flame, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { STUDIO_CONFIG } from '../../data/studioConfig';

const PILLARS = [
  {
    icon: <Palette className="w-6 h-6 text-gold" />,
    title: "Custom Artistry",
    subtitle: "Original Ink Concepts",
    description: "Every tattoo is an original concept designed specifically for your vision, anatomical placement, and personal identity."
  },
  {
    icon: <Sparkles className="w-6 h-6 text-gold" />,
    title: "Needle Precision",
    subtitle: "Fine Line & Smooth Shading",
    description: "Careful needle depth control ensures clean lines, sharp contrast, and smooth gradient shading designed to age gracefully."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-gold" />,
    title: "Clean Studio Standards",
    subtitle: "Hygienic Environment",
    description: "Single-use cartridge needles and clean workstations prepared for each client session."
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-gold" />,
    title: "Direct Consultation",
    subtitle: "1-on-1 Discussion",
    description: "Direct consultation with lazer in a comfortable studio setting to review ideas, sizing, and design details."
  }
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-studio-950 overflow-hidden border-t border-white/12">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-crimson/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Studio Philosophy"
          subtitle="About Lazer Ink Studio"
          title="Where Artistry Meets Permanent Identity"
          description="A dedicated tattoo studio focused on custom tattoo craftsmanship. Every piece is applied with precision, focus, and anatomical harmony."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 md:mb-24">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="font-headline text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wide leading-tight">
              Tattoos are personal milestones. <br />
              <span className="text-gold-gradient font-editorial italic normal-case text-2xl sm:text-3xl md:text-4xl block mt-1">
                Crafted with precision and lasting intent.
              </span>
            </h3>

            <p className="text-metal-300 text-sm sm:text-base leading-relaxed">
              At <strong>{STUDIO_CONFIG.brandName}</strong>, owner <strong>{STUDIO_CONFIG.ownerName}</strong> works directly with clients to create custom tattoos that reflect their personal vision. We focus on in-depth consultations, personalized design sizing, and dedicated application.
            </p>

            <p className="text-metal-400 text-sm sm:text-base leading-relaxed">
              Whether working on realism, fine line work, bold blackwork, or custom cover-ups, each session is handled with high attention to detail in a clean studio setting.
            </p>

            <div className="pt-4 space-y-3">
              {[
                "Single-use disposable needle cartridges",
                "Sanitized workstation barrier setup for each client",
                "Personalized sizing and placement planning",
                "Dedicated aftercare guidance"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-metal-200">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-studio-900 via-studio-850 to-studio-950 border border-gold/30 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-gold/10 rounded-full blur-3xl group-hover:bg-gold/20 transition-all duration-700" />

              <div className="relative z-10 space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/40 flex items-center justify-center shadow-glow-gold/20">
                  <Flame className="w-7 h-7 text-gold" />
                </div>

                <blockquote className="font-editorial text-2xl sm:text-3xl text-white italic leading-relaxed">
                  "{STUDIO_CONFIG.tagline} Every tattoo is crafted with precision, care, and dedication."
                </blockquote>

                <div className="pt-4 border-t border-white/12 flex items-center justify-between">
                  <div>
                    <div className="font-headline text-2xl text-white uppercase tracking-wider">{STUDIO_CONFIG.ownerName}</div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-gold font-display font-semibold">{STUDIO_CONFIG.brandName}</div>
                  </div>

                  <div className="text-right text-xs text-metal-400">
                    <div className="font-medium text-metal-300">{STUDIO_CONFIG.location.address}</div>
                    <div className="text-metal-500">{STUDIO_CONFIG.location.floor}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard
                variant="interactive"
                className="h-full flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/12 flex items-center justify-center mb-5 group-hover:border-gold/50 group-hover:bg-gold/10 transition-colors duration-300">
                    {pillar.icon}
                  </div>

                  <h4 className="font-headline text-2xl uppercase tracking-wider text-white mb-1">
                    {pillar.title}
                  </h4>

                  <span className="text-[10px] font-semibold uppercase tracking-widest text-gold block mb-3 font-display">
                    {pillar.subtitle}
                  </span>

                  <p className="text-metal-400 text-xs sm:text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
