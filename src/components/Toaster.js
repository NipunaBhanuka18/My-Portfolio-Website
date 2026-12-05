'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Download } from 'lucide-react';

const TOAST_EVENT = 'app:toast';
const icons = { check: Check, download: Download };

/** Fire a toast from anywhere: toast('Email copied', 'check'). */
export function toast(message, icon = 'check') {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message, icon, id: Date.now() } }));
}

/**
 * Single, non-intrusive toast just below the navbar (clear of the bottom floating pill).
 * Announced politely to screen readers through a live region that is always mounted.
 */
export default function Toaster() {
  const [current, setCurrent] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    const onToast = (e) => {
      setCurrent(e.detail);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCurrent(null), 2200);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      clearTimeout(timer.current);
    };
  }, []);

  const Icon = current ? icons[current.icon] ?? Check : null;

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[95] flex justify-center px-4">
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="glass flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-sm font-medium text-ink"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-accent text-white">
              <Icon className="size-3.5" aria-hidden="true" />
            </span>
            {current.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
