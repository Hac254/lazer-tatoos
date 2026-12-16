import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  badge?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  subtitle,
  title,
  description,
  align = 'center',
  className = '',
  badge
}) => {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto'
  }[align];

  return (
    <div className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignmentClass} ${className}`}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 mb-3 rounded-full text-[10px] font-semibold tracking-[0.25em] uppercase bg-gold/10 text-gold border border-gold/30 backdrop-blur-md font-display"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          {badge}
        </motion.div>
      )}

      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-2 font-display"
        >
          {subtitle}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: 0.12 }}
        className="font-headline text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.04em] text-white leading-none mb-4"
      >
        {title}
      </motion.h2>

      {/* Decorative divider */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 50, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="h-0.5 bg-gradient-to-r from-gold/80 to-gold/20 mb-4"
      />

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="text-metal-400 text-xs sm:text-sm leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};
