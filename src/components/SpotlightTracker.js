'use client';

import { useEffect } from 'react';

/**
 * One delegated pointer listener drives the cursor spotlight on every `.spotlight` card.
 * It writes --mouse-x / --mouse-y on the hovered card, at most once per animation frame.
 * It isn't attached at all on touch / coarse-pointer devices.
 */
export default function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let frame = 0;
    let last = null;

    const onMove = (e) => {
      last = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const card = last.target instanceof Element ? last.target.closest('.spotlight') : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${last.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${last.clientY - rect.top}px`);
      });
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
