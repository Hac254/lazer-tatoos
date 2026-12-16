import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'gold' | 'crimson' | 'interactive';
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  variant = 'default',
  glow = false,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-studio-900/60 border-white/12 hover:border-white/20',
    gold: 'bg-studio-900/70 border-gold/30 hover:border-gold/60 shadow-glow-gold/10',
    crimson: 'bg-studio-900/70 border-crimson/30 hover:border-crimson/60 shadow-glow-crimson/10',
    interactive: 'bg-studio-900/60 border-white/12 hover:border-gold/50 hover:bg-studio-850/80 hover:shadow-glow-gold/15 transition-all duration-500 cursor-pointer'
  }[variant];

  const glowStyles = glow ? 'shadow-2xl shadow-black/80' : '';

  return (
    <motion.div
      className={`relative rounded-xl md:rounded-2xl backdrop-blur-xl border p-6 md:p-8 ${variantStyles} ${glowStyles} ${className}`}
      {...props}
    >
      {/* Subtle top sheen highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none rounded-t-2xl" />
      {children}
    </motion.div>
  );
};
