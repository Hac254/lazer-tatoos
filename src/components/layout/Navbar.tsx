import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Phone, MessageCircle, Sun, Moon } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioConfig';
import { Button } from '../common/Button';

interface NavbarProps {
  activeSection?: string;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Book', path: '/booking' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onThemeToggle }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate(path);
  };

  const isLinkActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-studio-950/92 backdrop-blur-xl border-b border-white/12 py-3 shadow-2xl shadow-black/60'
          : 'bg-transparent py-4 md:py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 sm:gap-3 group shrink-0"
        >
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-gold/50 shadow-glow-gold/20 p-0.5 bg-black/60 group-hover:border-gold group-hover:scale-105 transition-all duration-300">
            <img
              src={STUDIO_CONFIG.logoUrl}
              alt="Lazer Ink Studio"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-headline text-base sm:text-3xl tracking-[0.06em] text-white group-hover:text-gold transition-colors uppercase leading-none">
              {STUDIO_CONFIG.brandName}
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.3em] text-metal-400 font-display font-semibold mt-0.5">
              Custom Tattoo Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.path);
            return (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className={`relative text-xs uppercase tracking-[0.25em] font-display font-semibold transition-colors py-1 cursor-pointer ${
                  active ? 'text-gold font-bold' : 'text-metal-300 hover:text-white'
                }`}
              >
                {link.name}
                {active && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full shadow-glow-gold/30"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Header Actions */}
        <div className="hidden lg:flex items-center gap-3.5">
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2.5 rounded-full bg-white/5 border border-white/12 text-metal-300 hover:text-gold transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <a
            href={`https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(STUDIO_CONFIG.contact.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/12 text-metal-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
            title="WhatsApp Consultation"
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <Button
            size="sm"
            variant="gold"
            onClick={() => navigate('/booking')}
            icon={<Calendar className="w-3.5 h-3.5" />}
          >
            Book Session
          </Button>
        </div>

        {/* Mobile Header Actions */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2 rounded-xl bg-studio-900/80 border border-white/12 text-metal-300 hover:text-gold transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Button
            size="sm"
            variant="gold"
            onClick={() => navigate('/booking')}
            className="text-[10px] px-2.5 py-1.5 font-display"
          >
            Book
          </Button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-studio-900/80 border border-white/12 text-metal-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-gold" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:hidden bg-studio-950/98 border-b border-white/12 backdrop-blur-2xl overflow-hidden px-6 py-6"
          >
            {/* Mobile Logo Brand Snippet */}
            <div className="flex items-center gap-3 pb-4 border-b border-white/12 mb-3">
              <img
                src={STUDIO_CONFIG.logoUrl}
                alt="Lazer Ink Studio"
                className="w-9 h-9 rounded-full object-cover border border-gold/40"
              />
              <div>
                <div className="font-headline text-xl text-white uppercase leading-none">{STUDIO_CONFIG.brandName}</div>
                <div className="text-[8px] uppercase tracking-[0.25em] text-gold font-display font-semibold mt-0.5">{STUDIO_CONFIG.tagline}</div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.path)}
                    className={`text-xs uppercase tracking-[0.25em] font-display font-semibold py-3 border-b border-white/12 flex items-center justify-between text-left cursor-pointer ${
                      active ? 'text-gold font-bold' : 'text-metal-300 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
                  </button>
                );
              })}

              {/* Mobile Direct Action Hub */}
              <div className="pt-4 flex flex-col gap-3">
                <div className="text-[11px] text-metal-400 font-sans">
                  <span>Location: {STUDIO_CONFIG.location.address}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={`tel:${STUDIO_CONFIG.contact.phone}`}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/12 text-xs font-semibold uppercase tracking-wider text-metal-200 font-display"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold" /> Call
                  </a>
                  <a
                    href={`https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(STUDIO_CONFIG.contact.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-xs font-semibold uppercase tracking-wider text-emerald-400 font-display"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
