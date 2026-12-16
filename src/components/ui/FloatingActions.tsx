import React, { useEffect, useRef, useState } from 'react';
import { FLOATING_ACTIONS_CONFIG } from '../../data/floatingActionsConfig';

const whatsappHref = `https://wa.me/${FLOATING_ACTIONS_CONFIG.whatsappPhone}?text=${encodeURIComponent(
  FLOATING_ACTIONS_CONFIG.whatsappMessage
)}`;
const tiktokHref = `https://www.tiktok.com/@${FLOATING_ACTIONS_CONFIG.tiktokUsername}`;

export const FloatingActions: React.FC = () => {
  const actionsRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isClearanceHidden, setIsClearanceHidden] = useState(false);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setIsVisible(true), 1000);
    let animationFrame = 0;

    const updateClearance = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const actions = actionsRef.current;
        if (!actions) return;

        const actionsRect = actions.getBoundingClientRect();
        const targets = document.querySelectorAll<HTMLElement>(
          'footer, form button[type="submit"], [data-cookie-banner]'
        );
        let lift = 0;

        targets.forEach((target) => {
          if (actions.contains(target)) return;
          const targetRect = target.getBoundingClientRect();
          const overlapsHorizontally =
            actionsRect.right > targetRect.left && actionsRect.left < targetRect.right;
          const overlapsVertically =
            actionsRect.top - lift < targetRect.bottom && actionsRect.bottom - lift > targetRect.top;

          if (overlapsHorizontally && overlapsVertically) {
            lift = Math.max(lift, actionsRect.bottom - targetRect.top + 12);
          }
        });

        const maxVisibleLift = Math.max(0, window.innerHeight - actionsRect.height - 16);
        const clearanceHidden = lift > maxVisibleLift;
        setIsClearanceHidden((current) =>
          current === clearanceHidden ? current : clearanceHidden
        );

        const nextLift = `${clearanceHidden ? 0 : Math.max(0, lift)}px`;
        if (actions.style.getPropertyValue('--floating-actions-lift') !== nextLift) {
          actions.style.setProperty('--floating-actions-lift', nextLift);
        }
      });
    };

    const mutationObserver = new MutationObserver(updateClearance);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const resizeObserver = new ResizeObserver(updateClearance);
    resizeObserver.observe(document.documentElement);
    window.addEventListener('scroll', updateClearance, { passive: true });
    window.addEventListener('resize', updateClearance, { passive: true });
    updateClearance();

    return () => {
      window.clearTimeout(revealTimer);
      window.cancelAnimationFrame(animationFrame);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateClearance);
      window.removeEventListener('resize', updateClearance);
    };
  }, []);

  return (
    <div
      ref={actionsRef}
      className={`floating-actions${isVisible ? ' floating-actions--visible' : ''}${
        isClearanceHidden ? ' floating-actions--clearance-hidden' : ''
      }`}
    >
      <a
        className="floating-action floating-action--tiktok"
        href={tiktokHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on TikTok"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.17V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.88 2.89 2.89 0 0 1-2.89-2.88 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.05.86.14V9.4a6.4 6.4 0 0 0-.86-.06 6.35 6.35 0 1 0 6.35 6.35V8.76a8.16 8.16 0 0 0 4.78 1.54V6.86c-.36 0-.71-.06-1.03-.17Z"
          />
        </svg>
        <span className="floating-action__tooltip" aria-hidden="true">
          Follow us on TikTok
        </span>
      </a>

      <a
        className="floating-action floating-action--whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M12.04 2A9.94 9.94 0 0 0 3.5 17.04L2 22l5.08-1.47A10 10 0 1 0 12.04 2Zm0 18.18a8.14 8.14 0 0 1-4.15-1.13l-.3-.18-3.02.87.9-2.94-.2-.31a8.18 8.18 0 1 1 6.77 3.69Zm4.49-6.13c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.13-.17.25-.66.81-.81.98-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.03-1.25-.75-.67-1.26-1.49-1.41-1.74-.15-.25-.02-.39.11-.51.11-.11.25-.3.37-.45.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12s.91 2.46 1.03 2.63c.12.17 1.79 2.73 4.34 3.83.61.26 1.08.42 1.45.54.61.19 1.16.16 1.6.1.49-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.49-.29Z"
          />
        </svg>
        <span className="floating-action__tooltip" aria-hidden="true">
          Chat with us on WhatsApp
        </span>
      </a>
    </div>
  );
};
