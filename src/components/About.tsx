import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-blue-400">Profile</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
          >
            {PROFILE.about.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
            {PROFILE.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-[15px] sm:text-base leading-[1.78] text-slate-300 max-w-[66ch]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Professional summary card */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(59, 130, 246, 0.14)"
              className="rounded-2xl bg-[#101626] border border-white/[0.08] p-6 sm:p-7 hover:border-blue-500/30 transition-colors duration-300"
            >
              <h3 className="font-display text-lg font-semibold text-white">
                Professional Summary
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Quick overview for recruiters and engineering teams
              </p>

              <dl className="mt-6 divide-y divide-white/[0.07]">
                {PROFILE.about.summary.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-slate-400 shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-slate-100 sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
