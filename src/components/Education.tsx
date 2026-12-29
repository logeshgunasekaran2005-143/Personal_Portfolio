import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  const { education } = PROFILE;
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-blue-400">Academics</p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
          >
            {education.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 max-w-4xl">
          <div ref={timelineRef} className="relative pl-6 sm:pl-9">
            {/* Scroll-drawn timeline stem */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-px bg-white/[0.08]"
            />
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
              className="absolute left-[7px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-blue-400 via-violet-500 to-transparent"
            />
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { scale: 1 } : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="absolute left-0 top-2.5 h-[15px] w-[15px] rounded-full border-2 border-blue-400 bg-[#080B14] shadow-[0_0_16px_rgba(59,130,246,0.5)]"
            />

            <SpotlightCard
              spotlightColor="rgba(59, 130, 246, 0.14)"
              className="rounded-2xl bg-[#101626] border border-white/[0.08] p-6 sm:p-8 hover:border-blue-500/35 transition-colors duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {education.degree}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] text-slate-300">
                      {education.institution}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-mono text-slate-400 sm:text-right shrink-0">
                  {education.graduationYear}
                </p>
              </div>

              <dl className="mt-6 pt-5 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <dt className="text-xs text-slate-500">Graduation Year</dt>
                  <dd className="mt-1 text-sm font-mono text-slate-200">
                    {education.graduationYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">CGPA</dt>
                  <dd className="mt-1 text-sm font-mono text-slate-200">
                    {education.cgpa}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Location</dt>
                  <dd className="mt-1 text-sm text-slate-200">
                    {education.location}
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 pt-5 border-t border-white/[0.07] space-y-2.5 text-sm leading-relaxed text-slate-300">
                {education.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 rounded-full bg-blue-400 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {education.note && (
                <p className="mt-5 text-xs text-slate-500">{education.note}</p>
              )}
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
