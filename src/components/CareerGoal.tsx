import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';

export function CareerGoal() {
  const { careerGoal } = PROFILE;

  return (
    <section
      id="goal"
      aria-labelledby="goal-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(59,130,246,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-4xl">
          <p className="text-sm font-medium text-violet-400">Direction</p>
          <h2
            id="goal-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
          >
            {careerGoal.heading}
          </h2>
          <p className="mt-6 font-display text-xl sm:text-2xl lg:text-[28px] font-medium leading-[1.45] tracking-[-0.015em] text-slate-100">
            “{careerGoal.statement}”
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 border-t border-white/[0.08] pt-10">
          {careerGoal.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.06}>
              <h3 className="font-display text-base font-semibold text-white">
                <span className="font-mono text-xs text-blue-400 mr-2.5 tabular-nums">
                  0{index + 1}.
                </span>
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
