import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Navigation, ExternalLink, ShieldCheck, Sparkles, Clock } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { STUDIO_CONFIG } from '../../data/studioConfig';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-studio-950/95 overflow-hidden border-t border-white/12">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Studio Sanctuary"
          subtitle="Location & Contact"
          title="Visit Lazer Ink Studio"
          description="A dedicated, clean studio environment. Consultations and custom tattoo sessions are conducted by appointment."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Address & Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-between space-y-6"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-studio-900/80 border border-gold/30 shadow-2xl backdrop-blur-xl relative overflow-hidden flex-1">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gold/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold block mb-1 font-display">
                    Studio Location
                  </span>
                  <h3 className="font-headline text-4xl sm:text-5xl font-bold text-white uppercase tracking-wider">
                    {STUDIO_CONFIG.brandName}
                  </h3>
                </div>

                <div className="space-y-4 pt-2 border-t border-white/12">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-headline text-2xl uppercase tracking-wide">
                        {STUDIO_CONFIG.location.address}
                      </div>
                      <div className="text-metal-400 text-xs mt-0.5 font-sans">
                        Landmark: {STUDIO_CONFIG.location.landmark}
                      </div>
                      <div className="text-metal-400 text-xs font-sans">
                        Floor: {STUDIO_CONFIG.location.floor}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-2 border-t border-white/12">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-0.5">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm font-sans">
                        Owner: <strong>{STUDIO_CONFIG.ownerName}</strong>
                      </div>
                      <div className="text-gold font-headline text-2xl tracking-wider">
                        {STUDIO_CONFIG.contact.phone}
                      </div>
                      <div className="text-metal-400 text-xs mt-0.5 font-sans">
                        {STUDIO_CONFIG.hours.appointmentNote}
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href={STUDIO_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl bg-white/5 hover:bg-gold hover:text-accent-contrast text-white border border-white/12 hover:border-gold font-display text-xs uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-gold group-hover:text-accent-contrast" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(STUDIO_CONFIG.contact.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-studio-900/60 border border-white/12 hover:border-emerald-500/50 hover:bg-studio-850 transition-all flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-metal-400 font-display">WhatsApp</div>
                  <div className="text-xs font-semibold text-white group-hover:text-emerald-400 transition-colors font-display">Chat Direct</div>
                </div>
              </a>

              <a
                href={`tel:${STUDIO_CONFIG.contact.phone}`}
                className="p-4 rounded-2xl bg-studio-900/60 border border-white/12 hover:border-gold/50 hover:bg-studio-850 transition-all flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center group-hover:bg-gold/20 transition-colors shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-metal-400 font-display">Direct Call</div>
                  <div className="text-xs font-semibold text-white group-hover:text-gold transition-colors font-display">{STUDIO_CONFIG.contact.phone}</div>
                </div>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Studio Atmosphere Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="h-full rounded-3xl bg-gradient-to-br from-studio-900 via-studio-850 to-studio-950 border border-white/12 p-8 sm:p-10 relative overflow-hidden shadow-2xl flex flex-col justify-between space-y-6">
              
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-[10px] font-semibold uppercase tracking-[0.25em] font-display">
                  <Sparkles className="w-3.5 h-3.5" />
                  Appointment Sanctuary
                </div>

                <h3 className="font-headline text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white">
                  Consultation & Inking Protocol
                </h3>

                <p className="text-metal-300 text-sm leading-relaxed font-sans">
                  Every tattoo session at Lazer Ink Studio is conducted in a private, focused environment. We take time to discuss the design, refine the placement, and ensure full comfort.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/12 font-sans">
                <div className="flex items-center gap-3 text-xs text-metal-300">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  <span>Single-use sterile cartridge needles for every client</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-metal-300">
                  <Clock className="w-4 h-4 text-gold shrink-0" />
                  <span>Flexible consultation slots by appointment</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-metal-300">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>Located Opposite to Gravity Gym, First Floor</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-metal-400 font-sans">
                  Ready to discuss your custom tattoo?
                </div>

                <a
                  href={`tel:${STUDIO_CONFIG.contact.phone}`}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-gold hover:bg-gold-light text-accent-contrast font-bold text-xs uppercase tracking-[0.2em] font-display text-center shadow-glow-gold/20 transition-all cursor-pointer"
                >
                  Call lazer
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
