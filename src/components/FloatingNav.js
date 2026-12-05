'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, FolderGit2, Layers, Mail, UserRound } from 'lucide-react';

const items = [
  { id: 'work', label: 'Work', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Bottom-centre section pill for one-handed navigation.
 * - The active section is whichever crosses the middle band of the viewport.
 * - Hidden over the hero, where the top navbar covers navigation.
 * - The footer has `pb-24`, so at rest the pill sits in empty space below the footer links.
 *   While the links themselves pass through the pill's band at the bottom of the viewport,
 *   the pill steps aside, so it never covers footer controls.
 */
export default function FloatingNav() {
  const [active, setActive] = useState(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [footerOverlap, setFooterOverlap] = useState(false);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => sectionObserver.observe(s));

    // Hero: counts as "visible" until it has mostly scrolled past the top navbar.
    const hero = document.getElementById('top');
    const heroObserver = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), {
      rootMargin: '0px 0px -35% 0px',
    });
    if (hero) heroObserver.observe(hero);

    // Footer: compare the footer's *content* box (its padding excluded) with the pill's band.
    const content = document.querySelector('[data-footer-content]');
    const PILL_BAND = 88; // bottom offset (16px) + pill height (~60px) + breathing room
    let frame = 0;
    const check = () => {
      frame = 0;
      if (!content) return;
      const rect = content.getBoundingClientRect();
      const style = getComputedStyle(content);
      const top = rect.top + parseFloat(style.paddingTop);
      const bottom = rect.bottom - parseFloat(style.paddingBottom);
      const bandTop = window.innerHeight - PILL_BAND;
      setFooterOverlap(bottom > bandTop && top < window.innerHeight);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      sectionObserver.disconnect();
      heroObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const show = !heroVisible && !footerOverlap;

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Section navigation"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3"
        >
          <ul className="flex items-center gap-0.5 glass rounded-full p-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_18px_40px_-18px_rgba(17,28,24,0.45)]!">
            {items.map(({ id, label, icon: Icon }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-label={label}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floating-nav-indicator"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <Icon className="relative size-4 shrink-0" aria-hidden="true" />
                    {/* Labels from 640px up; icons only on small phones */}
                    <span className="relative hidden sm:inline">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
