import Image from 'next/image';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { profile } from '@/data/portfolio';
import ColomboClock from './ColomboClock';
import CopyEmailButton from './CopyEmailButton';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import HoverCard from './HoverCard';
import SectionHeading from './SectionHeading';

export default function AboutContactSection() {
  const { photos, contact, socials } = profile;

  return (
    <>
      {/* About & engineering mindset */}
      <section id="about" className="bg-transparent">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-28">
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            {/* Photo frame: swap `photos.aboutImage` in src/data/portfolio.js */}
            <figure className="glass rotate-[-1.5deg] rounded-[2rem] p-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_30px_60px_-30px_rgba(17,28,24,0.35)]! transition-transform duration-500 hover:rotate-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-canvas">
                <Image
                  src={photos.aboutImage}
                  alt={`${profile.name} — about photo`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 90vw"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pb-1 pt-3 font-mono text-xs text-muted">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>

            {photos.galleryImages.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {photos.galleryImages.slice(0, 3).map((img) => (
                  <div key={img.src} className="relative aspect-square overflow-hidden rounded-xl border border-line">
                    <Image src={img.src} alt={img.alt} fill sizes="120px" className="object-cover object-top" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <SectionHeading eyebrow="About" title="Engineering mindset over hype." />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {profile.mindset.map((m, i) => (
                <li key={m.title}>
                  <HoverCard
                    as="div"
                    className="glass spotlight h-full rounded-2xl p-5 transition-[box-shadow,border-color] duration-300 hover:border-accent/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_18px_36px_-20px_rgba(21,128,61,0.35)]"
                  >
                    <p className="font-mono text-xs text-accent-deep">0{i + 1}</p>
                    <p className="mt-2 font-display font-semibold text-ink">{m.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.body}</p>
                  </HoverCard>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative bg-transparent">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="glass relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16">
            {/* Soft emerald glow in the card corner (static gradient, no blur filter) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(circle,rgb(21_128_61/0.14),transparent_65%)]"
            />

            <ColomboClock timeZone={profile.timeZone} />

            <h2 className="mt-6 max-w-2xl text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.08] tracking-tight">
              Let&apos;s build something <span className="text-accent">reliable</span> together.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Open to 2027 AI engineering and full-stack roles. The fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-deep"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate">{contact.email}</span>
              </a>
              <CopyEmailButton email={contact.email} />
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent-deep"
              >
                <Phone className="size-4" aria-hidden="true" />
                {contact.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 relative border-t border-line pt-8">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent-deep"
              >
                <LinkedinIcon className="size-4" />
                LinkedIn
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent-deep"
              >
                <GithubIcon className="size-4" />
                GitHub
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
