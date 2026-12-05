import { Award, Briefcase, GraduationCap, MapPin, School } from 'lucide-react';
import { education, experience } from '@/data/portfolio';
import HoverCard from './HoverCard';
import SectionHeading from './SectionHeading';

const eduIcons = { degree: GraduationCap, certification: Award, school: School };

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading eyebrow="Experience & Education" title="Where I've been building." />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          {/* Professional experience */}
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
              <Briefcase className="size-4" aria-hidden="true" />
              Professional Experience
            </h3>

            <ol className="mt-6 space-y-6">
              {experience.map((job) => (
                <li key={`${job.company}-${job.role}`}>
                  <HoverCard className="glass spotlight rounded-3xl p-6 transition-[box-shadow,border-color] duration-300 hover:border-accent/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_24px_48px_-24px_rgba(21,128,61,0.3)] sm:p-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-display text-xl font-bold tracking-tight text-ink">{job.role}</p>
                        <p className="mt-1 font-semibold text-accent-deep">{job.company}</p>
                        <p className="mt-0.5 text-sm text-muted">{job.product}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <span className="rounded-full border border-white/80 bg-white/60 px-3 py-1 font-mono text-xs text-ink">
                          {job.period}
                        </span>
                        {job.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent-deep">
                            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                            Present
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {job.location}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech used">
                      {job.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-md border border-white/80 bg-white/55 px-2 py-1 font-mono text-[0.7rem] text-muted transition-colors hover:border-accent/40 hover:bg-accent-soft hover:text-accent-deep"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </HoverCard>
                </li>
              ))}
            </ol>
          </div>

          {/* Education & certifications timeline */}
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
              <GraduationCap className="size-4" aria-hidden="true" />
              Education & Certifications
            </h3>

            <ol className="relative mt-6 ml-[1.125rem] space-y-8 border-l border-accent/25 pl-8">
              {education.map((item) => {
                const Icon = eduIcons[item.kind] ?? Award;
                return (
                  <li key={item.title} className="relative">
                    <span
                      className="absolute -left-[calc(3.125rem+0.5px)] top-0 flex size-9 items-center justify-center glass rounded-full text-accent"
                      aria-hidden="true"
                    >
                      <Icon className="size-4" />
                    </span>
                    <p className="font-mono text-xs text-muted">{item.period}</p>
                    <p className="mt-1 font-display font-semibold leading-snug text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">{item.org}</p>
                    {item.note && (
                      <p className="mt-2 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.7rem] text-accent-deep">
                        {item.note}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
