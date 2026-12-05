import { BrainCircuit, Cloud, CodeXml, FlaskConical, Layers } from 'lucide-react';
import { skillGroups } from '@/data/portfolio';
import HoverCard from './HoverCard';
import SectionHeading from './SectionHeading';

const icons = { brain: BrainCircuit, flask: FlaskConical, code: CodeXml, cloud: Cloud };

export default function SkillsSection() {
  return (
    <section id="skills" className="relative bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Four domains, one system mindset."
          description="From LLM orchestration to the cloud infrastructure it runs on."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon] ?? Layers;
            return (
              <HoverCard
                key={group.title}
                className="glass spotlight rounded-3xl p-6 transition-[box-shadow,border-color] duration-300 hover:border-accent/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_24px_48px_-24px_rgba(21,128,61,0.3)] sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent ring-1 ring-accent/15">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.7rem] text-muted">0{i + 1}</p>
                    <h3 className="text-lg font-bold tracking-tight">{group.title}</h3>
                  </div>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <li
                      key={s}
                      className="cursor-default rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-sm text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent-soft hover:text-accent-deep hover:shadow-[0_6px_14px_-8px_rgba(21,128,61,0.55)]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </HoverCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
