import { Briefcase } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  const { experience } = PROFILE;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06] bg-[#0A0E1A]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-blue-400">Training</p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
          >
            {experience.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 max-w-4xl">
          <SpotlightCard
            spotlightColor="rgba(139, 92, 246, 0.14)"
            className="rounded-2xl bg-[#101626] border border-white/[0.08] p-6 sm:p-8 hover:border-violet-500/35 transition-colors duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-400">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    <span className="font-medium text-white">
                      {experience.company}
                    </span>
                    <span className="mx-2 text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span>{experience.engagementType}</span>
                  </p>
                </div>
              </div>

              <div className="text-xs font-mono text-slate-400 sm:text-right shrink-0">
                <p>{experience.duration}</p>
                <p className="mt-1 text-slate-500">{experience.location}</p>
              </div>
            </div>

            <ul className="mt-6 pt-6 border-t border-white/[0.07] space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
              {experience.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 rounded-full bg-violet-400 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {experience.note && (
              <p className="mt-6 pt-4 border-t border-white/[0.05] text-xs text-slate-500">
                {experience.note}
              </p>
            )}
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
