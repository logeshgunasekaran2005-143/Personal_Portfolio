import {
  BrainCircuit,
  Code2,
  Database,
  LayoutTemplate,
  Server,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS: Record<string, typeof LayoutTemplate> = {
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  programming: Code2,
  'ai-ml': BrainCircuit,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06] bg-[#0A0E1A]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-blue-400">Capabilities</p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
          >
            My Technical Skills
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] sm:text-base leading-relaxed text-slate-400">
            Technologies and foundational concepts I work with across web
            development, databases, and machine learning.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isWide = category.id === 'ai-ml';

            return (
              <Reveal
                key={category.id}
                delay={index * 0.05}
                className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <SpotlightCard
                  spotlightColor={
                    category.id === 'ai-ml'
                      ? 'rgba(139, 92, 246, 0.16)'
                      : 'rgba(59, 130, 246, 0.14)'
                  }
                  className="group h-full rounded-2xl bg-[#101626] border border-white/[0.08] p-6 sm:p-7 hover:border-blue-500/35 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/15 group-hover:text-blue-300 group-hover:scale-105 transition-all duration-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul
                    className={`mt-6 border-t border-white/[0.07] pt-5 grid gap-x-6 gap-y-2.5 ${
                      isWide ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
                    }`}
                  >
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-sm text-slate-200 transition-transform duration-200 hover:translate-x-0.5"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-blue-400/75 shrink-0"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
