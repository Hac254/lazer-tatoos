import { useEffect, useState } from 'react';
import { STUDIO_CONFIG } from '../../data/studioConfig';

interface StudioLoaderProps {
  onLoaded: () => void;
}

const INK_PATH = 'M28 117 C95 93 123 84 166 87 C205 90 220 111 258 93 C310 69 344 72 432 105';

export const StudioLoader = ({ onLoaded }: StudioLoaderProps) => {
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const timeout = window.setTimeout(onLoaded, reducedMotion ? 1000 : 4500);
    return () => window.clearTimeout(timeout);
  }, [onLoaded, reducedMotion]);

  return (
    <div
      className={`studio-loader${reducedMotion ? ' studio-loader--reduced' : ''}`}
      role="status"
      aria-label={`Welcome to ${STUDIO_CONFIG.brandName}`}
    >
      <div className="studio-loader__scene" aria-hidden="true">
        <svg className="studio-loader__lettering" viewBox="0 0 460 150" role="presentation">
          <path id="studio-ink-path" className="studio-loader__motion-path" d={INK_PATH} />
          <path className="studio-loader__ink-shadow" d={INK_PATH} pathLength="1" />
          <path className="studio-loader__ink-line" d={INK_PATH} pathLength="1" />
          <text className="studio-loader__wordmark" x="230" y="99" textAnchor="middle">Lazer Ink</text>
          <g className="studio-loader__machine">
            <animateMotion dur="1.8s" begin="1s" fill="freeze" rotate="auto">
              <mpath href="#studio-ink-path" />
            </animateMotion>
            <rect x="-26" y="-10" width="45" height="18" rx="7" className="studio-loader__machine-body" />
            <rect x="-15" y="-17" width="19" height="7" rx="3" className="studio-loader__machine-coil" />
            <path d="M18 -2 L31 0 L18 3 Z" className="studio-loader__machine-grip" />
            <path d="M30 0 L42 0" className="studio-loader__machine-needle" />
          </g>
        </svg>
        <span className="studio-loader__splash studio-loader__splash--one" />
        <span className="studio-loader__splash studio-loader__splash--two" />
        <span className="studio-loader__splash studio-loader__splash--three" />
      </div>

      <div className="studio-loader__welcome">
        <p>Welcome to {STUDIO_CONFIG.brandName}</p>
      </div>
      <div className="studio-loader__wipe" aria-hidden="true" />
    </div>
  );
};
