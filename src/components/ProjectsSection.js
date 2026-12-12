'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, PanelRightOpen, Play, Star } from 'lucide-react';
import { projectCategories, projects } from '@/data/portfolio';
import { OPEN_PROJECT } from '@/lib/projectEvents';
import { GithubIcon } from './BrandIcons';
import Pipeline from './Pipeline';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';
import SectionHeading from './SectionHeading';

const spring = { type: 'spring', stiffness: 380, damping: 26 };

function Badges({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.featured && (
        <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.7rem] font-medium text-accent-deep">
          <Star className="size-3 fill-current" aria-hidden="true" />
          {project.flagship ? 'Flagship' : 'Featured'}
        </span>
      )}
      {(project.tag ? [project.tag] : project.categories).map((c) => (
        <span key={c} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.7rem] text-muted">
          {c}
        </span>
      ))}
    </div>
  );
}

function TechList({ tech }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {tech.map((t) => (
        <li key={t} className="rounded-md bg-sage px-2 py-1 font-mono text-[0.7rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Actions({ project, onDetails }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={(e) => {
          // Safari doesn't focus buttons on click; focus explicitly so the modal can return focus here.
          e.currentTarget.focus();
          onDetails(project);
        }}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-deep"
      >
        <PanelRightOpen className="size-4" aria-hidden="true" />
        Details
      </button>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-deep"
          aria-label={`Open the ${project.title} live demo`}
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
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent-deep"
        aria-label={`View ${project.title} on GitHub`}
      >
        <GithubIcon className="size-4" />
        GitHub
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}

const cardMotion = {
  layout: true,
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98 },
  whileHover: { y: -3 },
  transition: spring,
};

const cardBase =
  'glass spotlight group rounded-3xl transition-[box-shadow,border-color] duration-300 hover:border-accent/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_24px_48px_-24px_rgba(21,128,61,0.35)]';

/** Wide Bento card for the flagship project (shown when "All" is active). */
function FlagshipCard({ project, onDetails }) {
  return (
    <motion.article {...cardMotion} id={`project-${project.slug}`} className={`${cardBase} scroll-mt-24 overflow-hidden md:col-span-2`}>
      <ProjectPreview
        project={project}
        sizes="(min-width: 1152px) 1070px, (min-width: 640px) calc(100vw - 5rem), calc(100vw - 3.5rem)"
        className="m-3 sm:m-4 sm:mb-0"
      />
      <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="@container flex flex-col p-6 sm:p-8">
          <Badges project={project} />
          <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{project.title}</h3>
          <p className="mt-1 text-sm font-medium text-accent-deep">{project.subtitle}</p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-6 rounded-2xl border border-white/75 bg-white/40 p-4">
            <p className="mb-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted">Pipeline</p>
            <Pipeline steps={project.pipeline} label={`${project.title} architecture pipeline`} />
          </div>
          <div className="mt-6">
            <TechList tech={project.tech} />
          </div>
          <div className="mt-auto pt-7">
            <Actions project={project} onDetails={onDetails} />
          </div>
        </div>

        {/* Highlight strip */}
        <div className="border-t border-white/75 bg-white/35 p-6 sm:p-8 lg:border-l lg:border-t-0">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">Highlights</p>
          <ul
            className={`mt-4 grid gap-3 lg:grid-cols-1 ${project.metrics.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}
            aria-label="Key metrics"
          >
            {project.metrics.map((m, i) => (
              <li key={m} className="flex items-center gap-3 rounded-2xl border border-white/75 bg-white/70 px-4 py-3.5 shadow-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span className="font-display text-sm font-semibold leading-snug text-ink">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project, onDetails }) {
  return (
    <motion.article {...cardMotion} id={`project-${project.slug}`} className={`${cardBase} @container flex h-full scroll-mt-24 flex-col p-6 sm:p-7`}>
      <ProjectPreview
        project={project}
        sizes="(min-width: 1152px) 520px, (min-width: 768px) calc(50vw - 5rem), calc(100vw - 5rem)"
        className="-mx-2 -mt-2 mb-5 sm:-mx-3 sm:-mt-3"
      />
      <Badges project={project} />
      <h3 className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">{project.title}</h3>
      <p className="mt-1 text-sm font-medium text-accent-deep">{project.subtitle}</p>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-5 rounded-2xl border border-white/75 bg-white/40 p-4">
          <p className="mb-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted">Pipeline</p>
          <Pipeline steps={project.pipeline} label={`${project.title} architecture pipeline`} />
        </div>

      <ul className="mt-5 grid gap-2 sm:grid-cols-3" aria-label="Key metrics">
        {project.metrics.map((m) => (
          <li key={m} className="rounded-xl border border-accent/15 bg-accent-soft/80 px-3 py-2 font-mono text-xs font-medium leading-snug text-ink">
            {m}
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <TechList tech={project.tech} />
      </div>

      <div className="mt-auto pt-6">
        <Actions project={project} onDetails={onDetails} />
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);
  const [pending, setPending] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  // ⌘K "Projects" commands: show every card, then scroll to the project and open its Details.
  useEffect(() => {
    const onOpen = (e) => {
      setActive('All');
      setPending(e.detail);
    };
    window.addEventListener(OPEN_PROJECT, onOpen);
    return () => window.removeEventListener(OPEN_PROJECT, onOpen);
  }, []);

  useEffect(() => {
    if (!pending) return;
    const id = requestAnimationFrame(() => {
      const card = document.getElementById(`project-${pending}`);
      card?.scrollIntoView({ block: 'start' });
      // Focus the card's Details button so closing the modal returns focus to the card.
      card?.querySelector('[aria-haspopup="dialog"]')?.focus({ preventScroll: true });
      setSelected(projects.find((p) => p.slug === pending) ?? null);
      setPending(null);
    });
    return () => cancelAnimationFrame(id);
  }, [pending]);

  const visible = active === 'All' ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <section id="work" className="relative bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Selected Work"
          title="Systems built to be trusted."
          description="AI agents with guardrails, research-grade ML pipelines and production-minded full-stack builds."
        />

        <LayoutGroup>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {projectCategories.map((cat) => {
              const isActive = cat === active;
              const count = cat === 'All' ? projects.length : projects.filter((p) => p.categories.includes(cat)).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  aria-pressed={isActive}
                  className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                    isActive ? 'border-accent text-white' : 'border-line bg-surface text-muted hover:border-accent/40 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                  <span className={`relative font-mono text-xs ${isActive ? 'text-white/80' : 'text-muted'}`}>{count}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) =>
                active === 'All' && project.flagship ? (
                  <FlagshipCard key={project.slug} project={project} onDetails={setSelected} />
                ) : (
                  <ProjectCard key={project.slug} project={project} onDetails={setSelected} />
                ),
              )}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}
