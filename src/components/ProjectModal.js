'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Play, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import Pipeline from './Pipeline';
import ProjectPreview from './ProjectPreview';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible project details dialog: a bottom sheet on mobile, a centred panel from 640px.
 * Closes on Escape and backdrop click, traps Tab, locks page scroll and restores focus on close.
 * Portalled to <body> so no section's stacking context (e.g. `isolate`) can trap it under the navbar.
 */
export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="glass relative flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] bg-[#F3F7F2]/90! shadow-2xl! sm:rounded-[2rem]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line bg-white/50 px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <p className="font-mono text-xs text-accent-deep">{project.tag ?? project.categories.join(' · ')}</p>
                <h2 id="project-modal-title" className="mt-1 text-2xl font-bold tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-muted">{project.subtitle}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/50"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
              <ProjectPreview project={project} sizes="(min-width: 640px) 610px, calc(100vw - 3rem)" className="mb-6" />

              {project.details?.role && (
                <p className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-ink">
                  <span className="font-semibold">My role · </span>
                  {project.details.role}
                </p>
              )}

              {project.details?.problem && (
                <section className="mt-6">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">Problem</h3>
                  <p className="mt-2 leading-relaxed text-muted">{project.details.problem}</p>
                </section>
              )}

              {project.pipeline?.length > 0 && (
                <section className="@container mt-6">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">Pipeline</h3>
                  <div className="mt-3 rounded-2xl border border-white/75 bg-white/60 p-4">
                    <Pipeline steps={project.pipeline} label={`${project.title} architecture pipeline`} />
                  </div>
                </section>
              )}

              {project.details?.architecture?.length > 0 && (
                <section className="mt-6">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">
                    Architecture &amp; approach
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.details.architecture.map((point) => (
                      <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.details?.benchmarks?.length > 0 && (
                <section className="mt-6">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">
                    Verified benchmarks
                  </h3>
                  <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {project.details.benchmarks.map((b) => (
                      <div key={b.label} className="flex flex-col rounded-2xl border border-white/75 bg-white/70 px-3 py-3 shadow-sm">
                        <dt className="order-2 mt-1 text-xs leading-snug text-muted">{b.label}</dt>
                        <dd className="order-1 font-display text-xl font-bold tracking-tight text-accent-deep">{b.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <section className="mt-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">Key metrics</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <li key={m} className="rounded-xl border border-line bg-accent-soft px-3 py-2.5 font-mono text-xs font-medium text-ink">
                      {m}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">Stack</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[0.7rem] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Footer */}
            <div className="flex flex-col gap-2 border-t border-line bg-white/50 px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:px-8">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-deep sm:w-auto"
                >
                  <Play className="size-4 fill-current" aria-hidden="true" />
                  Live Demo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-deep sm:w-auto"
              >
                <GithubIcon className="size-4" />
                View repository
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
