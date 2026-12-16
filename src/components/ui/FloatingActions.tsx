import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { STUDIO_CONFIG } from '../../data/studioConfig';

const MOBILE_QUERY = '(max-width: 639px)';

export const FloatingActions: React.FC = () => {
  const location = useLocation();
  const stackRef = useRef<HTMLElement | null>(null);
  const clearanceRef = useRef(0);
  const visibilityRef = useRef(true);
  const [clearance, setClearance] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let frame = 0;

    const updateClearance = () => {
      const isMobile = window.matchMedia(MOBILE_QUERY).matches;
      const buttonSize = isMobile ? 48 : 56;
      const sideOffset = isMobile ? 16 : 20;
      const stackElement = stackRef.current;
      if (!stackElement) return;

      const stackRect = stackElement.getBoundingClientRect();
      const stackLeft = window.innerWidth - sideOffset - buttonSize;
      const stackRight = window.innerWidth - sideOffset;
      const baseTop = stackRect.top + clearanceRef.current;
      const baseBottom = stackRect.bottom + clearanceRef.current;
      let requiredClearance = 0;

      document
        .querySelectorAll<HTMLElement>(
          'footer, button, [role="button"], a[href="/booking"], form input, form select, form textarea, [data-cookie-banner], #cookie-banner, [aria-label*="cookie" i]'
        )
        .forEach((element) => {
          if (element === stackElement || stackElement.contains(element)) return;

          const rect = element.getBoundingClientRect();
          const overlapsHorizontally = rect.right > stackLeft && rect.left < stackRight;
          const overlapsVertically = rect.bottom > baseTop && rect.top < baseBottom;

          if (overlapsHorizontally && overlapsVertically) {
            requiredClearance = Math.max(
              requiredClearance,
              clearanceRef.current + stackRect.bottom - rect.top + 12
            );
          }
        });

      const nextClearance = Math.max(0, requiredClearance);
      if (Math.abs(clearanceRef.current - nextClearance) >= 1) {
        clearanceRef.current = nextClearance;
        setClearance(nextClearance);
      }

      const nextVisibility = baseTop - nextClearance >= 0;
      if (visibilityRef.current !== nextVisibility) {
        visibilityRef.current = nextVisibility;
        setIsVisible(nextVisibility);
      }
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateClearance);
    };

    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [location.pathname]);

  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    STUDIO_CONFIG.contact.whatsappMessage
  )}`;
  const tiktokUrl = `https://www.tiktok.com/@${encodeURIComponent(
    STUDIO_CONFIG.socials.tiktokUsername
  )}`;

  return (
    <nav
      ref={stackRef}
      aria-label="Social contact links"
      aria-hidden={!isVisible}
      className="floating-actions"
      style={{
        '--floating-clearance': `${clearance}px`,
        visibility: isVisible ? 'visible' : 'hidden',
      } as React.CSSProperties}
    >
      <a
        aria-label="Follow us on TikTok"
        className="floating-action floating-action--tiktok"
        href={tiktokUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <svg aria-hidden="true" className="floating-action__icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
        <span aria-hidden="true" className="floating-action__tooltip">Follow us on TikTok</span>
      </a>

      <a
        aria-label="Chat with us on WhatsApp"
        className="floating-action floating-action--whatsapp"
        href={whatsappUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <svg aria-hidden="true" className="floating-action__icon floating-action__icon--whatsapp" viewBox="0 0 720 720" fill="currentColor">
          <path d="M360 0C161.18 0 0 161.18 0 360c0 65.41 17.45 126.75 47.94 179.61L0 720l187.02-44.21C238.36 703.97 297.3 720 360 720c198.82 0 360-161.18 360-360S558.82 0 360 0m0 655.52c-60.17 0-116.13-17.98-162.82-48.87L86.69 634.79l30.99-105.61c-33.53-47.93-53.2-106.26-53.2-169.19C64.48 196.78 196.79 64.47 360 64.47s295.52 132.31 295.52 295.52S523.21 655.51 360 655.51Z" />
          <path d="m444.35 407.52 87.1 41.06c4 1.88 6.56 5.94 6.2 10.34-.94 11.46-5.54 34.43-26.13 55.02-58.12 58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74 20.59-20.59 43.56-25.19 55.02-26.13 4.41-.36 8.46 2.2 10.34 6.2l41.07 87.1c1.94 4.12 1.09 9.02-2.13 12.24l-30.61 30.61c-6.62 6.62-8.56 16.93-4 25.11 11.17 20.03 26.19 39.32 43.59 57.07 17.75 17.4 37.04 32.43 57.07 43.59 8.18 4.56 18.48 2.62 25.11-4l30.61-30.61c3.22-3.22 8.12-4.08 12.24-2.13" />
        </svg>
        <span aria-hidden="true" className="floating-action__tooltip">Chat on WhatsApp</span>
      </a>
    </nav>
  );
};
