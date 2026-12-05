import Image from 'next/image';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { heroChips, profile } from '@/data/portfolio';
import CopyEmailButton from './CopyEmailButton';
import DownloadCvButton from './DownloadCvButton';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-transparent">

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pb-28 lg:pt-24">
        {/* Left: editorial intro */}
        <div className="min-w-0">
          <p className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/75 bg-white/60 py-1.5 pl-2.5 pr-3.5 text-xs font-medium leading-snug text-muted shadow-sm backdrop-blur min-[400px]:rounded-full sm:text-sm">
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-moss opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span className="min-w-0">{profile.status}</span>
          </p>

          <p className="mt-7 font-mono text-sm text-accent-deep">Hi, I&apos;m {profile.name} —</p>
          <h1 className="mt-3 text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            {profile.role.split(' & ')[0]} &amp;{' '}
            <span className="bg-gradient-to-r from-accent to-teal-700 bg-clip-text text-transparent">
              {/* Non-breaking hyphen so "Full-Stack" never splits across lines */}
              {profile.role.split(' & ')[1].replaceAll('-', '‑')}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.tagline}</p>

          <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <a
              href="#work"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-deep"
            >
              Explore Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <CopyEmailButton email={profile.contact.email} />
            {/* Links to public/Nipuna-Bhanuka-CV.pdf (profile.cvUrl) */}
            <DownloadCvButton className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/75 bg-white/60 px-5 text-sm font-semibold text-ink shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent-deep" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/60 hover:text-ink"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/60 hover:text-accent-deep"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Right: framed portrait with floating chips */}
        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm lg:max-w-none">
          <div className="glass relative rounded-[2rem] p-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_30px_60px_-30px_rgba(17,28,24,0.35)]!">
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-sage">
              <Image
                src={profile.photos.profileImage}
                alt={`Portrait of ${profile.name}`}
                fill
                preload
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
          </div>

          {heroChips[0] && (
            <div className="absolute -bottom-5 left-3 max-w-[85%] rounded-2xl glass px-4 py-3 shadow-lg backdrop-blur motion-safe:animate-[float_6s_ease-in-out_infinite] sm:-left-6">
              <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">{heroChips[0].label}</p>
              <p className="mt-0.5 text-sm font-semibold text-ink">{heroChips[0].value}</p>
            </div>
          )}
          {heroChips[1] && (
            <div className="absolute -top-4 right-3 flex items-center gap-2 rounded-2xl glass px-3.5 py-2.5 shadow-lg backdrop-blur motion-safe:animate-[float_6s_ease-in-out_infinite_1.5s] sm:-right-5">
              <Sparkles className="size-4 text-accent" aria-hidden="true" />
              <p className="font-mono text-xs text-ink">
                <span className="text-muted">{heroChips[1].label} · </span>
                {heroChips[1].value}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
