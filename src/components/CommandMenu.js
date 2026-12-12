'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, CornerDownLeft, Download, Hash, Mail, PanelRightOpen, Play, Search } from 'lucide-react';
import { navLinks, profile, projects } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { copyText } from '@/lib/clipboard';
import { openProject } from '@/lib/projectEvents';
import { toast } from './Toaster';

/** Open the palette from anywhere (e.g. the Navbar button) without shared React state. */
export const OPEN_COMMAND_MENU = 'open-command-menu';
export const openCommandMenu = () => window.dispatchEvent(new Event(OPEN_COMMAND_MENU));

function scrollToSection(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', hash);
}

function openExternal(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const restoreFocusRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
    setCopied(false);
  }, []);

  const commands = useMemo(
    () => [
      ...[...navLinks, { label: 'Contact', href: '#contact' }].map((l) => ({
        id: `nav-${l.href}`,
        group: 'Jump to',
        label: l.label,
        icon: Hash,
        run: () => {
          close();
          // Let the dialog unmount (and page scroll unlock) before scrolling.
          requestAnimationFrame(() => scrollToSection(l.href));
        },
      })),
      ...projects
        .filter((p) => p.featured)
        .map((p) => ({
          id: `project-${p.slug}`,
          group: 'Projects',
          label: p.title,
          hint: p.subtitle,
          icon: PanelRightOpen,
          run: () => {
            close();
            // Let the palette unmount (and its focus restore run) before the Details modal opens.
            requestAnimationFrame(() => openProject(p.slug));
          },
        })),
      ...projects
        .filter((p) => p.demo)
        .map((p) => ({
          id: `demo-${p.slug}`,
          group: 'Live demos',
          label: `${p.title} live demo`,
          hint: p.demo.replace(/^https?:\/\//, ''),
          icon: Play,
          external: true,
          run: () => {
            openExternal(p.demo);
            close();
          },
        })),
      ...projects.map((p) => ({
        id: `repo-${p.slug}`,
        group: 'Project repositories',
        label: p.title,
        hint: p.subtitle,
        icon: GithubIcon,
        external: true,
        run: () => {
          openExternal(p.github);
          close();
        },
      })),
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.contact.email,
        icon: Copy,
        keepOpen: true,
        run: async () => {
          if (await copyText(profile.contact.email)) {
            setCopied(true);
            toast('Email copied to clipboard', 'check');
            setTimeout(close, 900);
          } else {
            window.location.href = `mailto:${profile.contact.email}`;
            close();
          }
        },
      },
      {
        id: 'email',
        group: 'Actions',
        label: 'Send an email',
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.contact.email}`;
          close();
        },
      },
      {
        id: 'cv',
        group: 'Actions',
        label: 'Download CV',
        hint: 'PDF',
        icon: Download,
        run: () => {
          const a = document.createElement('a');
          a.href = profile.cvUrl;
          a.download = profile.cvFileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          toast('Downloading CV…', 'download');
          close();
        },
      },
      {
        id: 'linkedin',
        group: 'Actions',
        label: 'Open LinkedIn',
        icon: LinkedinIcon,
        external: true,
        run: () => {
          openExternal(profile.socials.linkedin);
          close();
        },
      },
      {
        id: 'github',
        group: 'Actions',
        label: 'Open GitHub profile',
        icon: GithubIcon,
        external: true,
        run: () => {
          openExternal(profile.socials.github);
          close();
        },
      },
    ],
    [close],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint ?? ''} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcut (Cmd/Ctrl+K) + the custom open event
  useEffect(() => {
    setMounted(true);
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_COMMAND_MENU, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen);
    };
  }, []);

  // Focus management + scroll lock while open
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = overflow;
      restoreFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  // Keep the active option scrolled into view
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[activeIndex]?.run();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      e.preventDefault(); // Keep focus in the palette; arrows move through the options.
    }
  };

  if (!mounted) return null;

  let lastGroup = null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-menu"
          className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[12vh] sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={close} aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ y: -12, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -12, scale: 0.98, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="glass relative w-full max-w-xl overflow-hidden rounded-3xl bg-white/80! shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_30px_80px_-20px_rgba(17,28,24,0.45)]!"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 sm:px-5">
              <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                role="combobox"
                aria-expanded="true"
                aria-controls="command-menu-list"
                aria-activedescendant={filtered[activeIndex] ? `cmd-${filtered[activeIndex].id}` : undefined}
                aria-autocomplete="list"
                placeholder="Search sections, projects, actions…"
                className="min-h-14 w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted/80"
              />
              <kbd className="hidden shrink-0 rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.7rem] text-muted sm:inline">
                Esc
              </kbd>
            </div>

            <ul
              ref={listRef}
              id="command-menu-list"
              role="listbox"
              aria-label="Commands"
              className="max-h-[min(60dvh,26rem)] overflow-y-auto overscroll-contain p-2"
            >
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-muted" role="presentation">
                  No results for “{query}”
                </li>
              )}
              {filtered.map((cmd, index) => {
                const Icon = cmd.icon;
                const isActive = index === activeIndex;
                const showGroup = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                const isCopied = cmd.id === 'copy-email' && copied;
                return (
                  <li key={cmd.id} role="presentation">
                    {showGroup && (
                      <p className="px-3 pb-1.5 pt-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted" aria-hidden="true">
                        {cmd.group}
                      </p>
                    )}
                    <div
                      id={`cmd-${cmd.id}`}
                      role="option"
                      aria-selected={isActive}
                      data-index={index}
                      onMouseMove={() => !isActive && setActiveIndex(index)}
                      onClick={() => cmd.run()}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
                        isActive ? 'bg-accent text-white' : 'text-ink'
                      }`}
                    >
                      {isCopied ? (
                        <Check className="size-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                      )}
                      <span className="min-w-0 flex-1 truncate">
                        <span className="font-medium">{isCopied ? 'Copied!' : cmd.label}</span>
                        {cmd.hint && !isCopied && (
                          <span className={`ml-2 hidden sm:inline ${isActive ? 'text-white/80' : 'text-muted'}`}>{cmd.hint}</span>
                        )}
                      </span>
                      {cmd.external ? (
                        <ArrowUpRight className="size-4 shrink-0 opacity-70" aria-hidden="true" />
                      ) : (
                        isActive && <CornerDownLeft className="size-4 shrink-0 opacity-80" aria-hidden="true" />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="hidden items-center gap-4 border-t border-line px-5 py-2.5 font-mono text-[0.68rem] text-muted sm:flex">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
