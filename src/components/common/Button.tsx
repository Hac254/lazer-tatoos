import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  asAnchor?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  asAnchor = false,
  href,
  target,
  rel,
  ...props
}) => {
  const sizeStyles = {
    sm: 'px-4 py-2 text-xs tracking-wider',
    md: 'px-6 py-3 text-sm tracking-widest',
    lg: 'px-8 py-4 text-base tracking-widest font-semibold'
  }[size];

  const variantStyles = {
    primary: 'bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-active border border-accent-hover font-semibold shadow-glow-gold/30 hover:shadow-glow-gold/50 cta-glow focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-950',
    gold: 'bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-active border border-accent-hover font-bold shadow-glow-gold/30 hover:shadow-glow-gold/50 cta-glow focus-visible:ring-2 focus-visible:ring-accent-hover focus-visible:ring-offset-2 focus-visible:ring-offset-studio-950',
    secondary: 'bg-transparent text-accent border border-accent hover:bg-accent hover:text-accent-contrast active:bg-accent-active active:text-accent-contrast backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-950',
    outline: 'bg-transparent text-accent border border-accent hover:bg-accent hover:text-accent-contrast active:bg-accent-active active:text-accent-contrast backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-950',
    ghost: 'bg-transparent text-metal-300 hover:text-accent hover:bg-white/5 active:bg-white/10 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-950'
  }[variant];

  const baseStyles = 'relative inline-flex items-center justify-center gap-2.5 rounded-full uppercase font-display transition-all duration-300 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed disabled:shadow-none disabled:grayscale-[0.3] group overflow-hidden';

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === 'right' && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      {/* Metallic hover shimmer effect */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
    </>
  );

  if (asAnchor && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
};
