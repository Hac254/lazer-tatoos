import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, Phone, MapPin } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioConfig';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Gallery Archive', path: '/gallery' },
    { name: 'Tattoo Services', path: '/services' },
    { name: 'About Studio', path: '/about' },
    { name: 'Book Session', path: '/booking' },
    { name: 'Studio Location', path: '/contact' },
  ];

  return (
    <footer className="relative bg-studio-950 border-t border-white/12 pt-16 pb-12 overflow-hidden z-10">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-white/12">
          
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/40 shadow-glow-gold/15 p-0.5 bg-black/60 shrink-0">
                <img
                  src={STUDIO_CONFIG.logoUrl}
                  alt="Lazer Ink Studio"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="font-headline text-2xl sm:text-3xl tracking-wider text-white uppercase leading-none">
                {STUDIO_CONFIG.brandName}
              </span>
            </div>

            <p className="text-metal-400 text-xs sm:text-sm leading-relaxed font-sans">
              Custom tattoo studio in Karimnagar. Specializing in custom designs, fine line, blackwork, realism, and cover-ups. Owner: <strong>{STUDIO_CONFIG.ownerName}</strong>.
            </p>

            <div className="text-[10px] text-gold font-display uppercase tracking-[0.25em] pt-1">
              By Appointment & Consultation
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-headline text-lg uppercase tracking-wider text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-xs sm:text-sm text-metal-400 hover:text-gold transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-gold/40">›</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Location */}
          <div>
            <h4 className="font-headline text-lg uppercase tracking-wider text-white mb-4">
              Studio Location
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-metal-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block font-medium">{STUDIO_CONFIG.location.address}</strong>
                  {STUDIO_CONFIG.location.floor}
                </span>
              </div>

              <div className="pt-2 border-t border-white/12 space-y-1 font-sans">
                <div className="text-metal-300">{STUDIO_CONFIG.hours.appointmentNote}</div>
              </div>
            </div>
          </div>

          {/* Direct Connect Hub */}
          <div>
            <h4 className="font-headline text-lg uppercase tracking-wider text-white mb-4">
              Direct Contact
            </h4>
            <p className="text-xs text-metal-400 mb-4 font-sans">
              Connect directly with lazer for consultations and booking appointments.
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(STUDIO_CONFIG.contact.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-studio-900 border border-white/12 hover:border-emerald-500/50 hover:bg-studio-850 text-white transition-all text-xs font-medium"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span className="font-sans">WhatsApp: {STUDIO_CONFIG.contact.displayPhone}</span>
              </a>

              <a
                href={`tel:${STUDIO_CONFIG.contact.phone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-studio-900 border border-white/12 hover:border-gold/50 hover:bg-studio-850 text-white transition-all text-xs font-medium"
              >
                <div className="w-7 h-7 rounded-lg bg-gold/20 text-gold flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-sans">Call: {STUDIO_CONFIG.contact.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-metal-500 font-sans">
          <div>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-studio-900 border border-white/12 hover:border-gold text-metal-300 hover:text-white transition-colors uppercase tracking-[0.2em] text-[10px] font-display cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-gold" />
          </button>
        </div>
      </div>
    </footer>
  );
};
