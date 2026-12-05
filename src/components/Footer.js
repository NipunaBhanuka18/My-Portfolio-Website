import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/50 backdrop-blur-lg">
      <div data-footer-content className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pb-24 pt-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="inline-flex min-h-11 items-center font-display text-lg font-extrabold tracking-tight text-ink">
            {profile.initials}
            <span className="text-accent">.</span>
          </a>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} {profile.name} · {profile.role}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-1 gap-y-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-sm text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <span className="mx-1 hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-accent-deep"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent-deep"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
