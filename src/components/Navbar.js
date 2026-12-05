'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolio';
import { openCommandMenu } from './CommandMenu';
import DownloadCvButton from './DownloadCvButton';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [shortcut, setShortcut] = useState('Ctrl K');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  // Show the platform-correct shortcut hint after hydration
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setShortcut('⌘K');
  }, []);

  // Close on Escape and when resizing up to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = (e) => e.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/75 bg-white/55 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.6),0_8px_30px_rgba(17,28,24,0.06)] backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex min-h-11 items-center font-display text-xl font-extrabold tracking-tight text-ink"
          aria-label={`${profile.name}, back to top`}
          onClick={() => setOpen(false)}
        >
          {profile.initials}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-accent-soft hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openCommandMenu();
            }}
            aria-label="Open command menu"
            aria-keyshortcuts="Meta+K Control+K"
            className="inline-flex size-11 items-center justify-center gap-2 rounded-full border border-white/75 bg-white/60 text-muted transition-colors hover:border-accent/50 hover:text-ink md:w-auto md:px-3.5"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden text-sm md:inline">Search</span>
            <kbd className="hidden rounded-md border border-line bg-white/70 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted md:inline">
              {shortcut}
            </kbd>
          </button>
          <DownloadCvButton className="hidden min-h-11 items-center gap-1.5 rounded-full border border-white/75 bg-white/60 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent-deep lg:inline-flex" />
          <a
            href="#contact"
            className="hidden min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-deep sm:inline-flex"
          >
            Contact
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/75 bg-white/60 text-ink transition-colors hover:border-accent/50 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-accent via-moss to-accent"
      />

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/75 bg-white/70 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {[...navLinks, { label: 'Contact', href: '#contact' }].map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-medium text-ink transition-colors hover:bg-accent-soft"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
              <li className="mt-2">
                <DownloadCvButton onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-3 text-base font-semibold text-white" />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
