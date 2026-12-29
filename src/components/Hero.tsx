import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  UserRound,
} from 'lucide-react';
import { PROFILE, type SocialLink } from '../data/profile';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onDownloadResume: () => void;
  onPlaceholderSocial: (social: SocialLink) => void;
}

const FLOATING_BADGES = [
  { label: 'React', position: 'top-6 -left-4 sm:-left-6' },
  { label: 'Node.js', position: 'top-16 -right-3 sm:-right-7' },
  { label: 'MongoDB', position: 'bottom-16 -left-4 sm:-left-8' },
  { label: 'Python', position: 'bottom-6 -right-2 sm:-right-5' },
];

export function Hero({
  onNavigate,
  onDownloadResume,
  onPlaceholderSocial,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(
    PROFILE.animatedTitles[0]
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(PROFILE.animatedTitles[0]);
      return;
    }

    const currentFullTitle = PROFILE.animatedTitles[titleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentFullTitle) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % PROFILE.animatedTitles.length);
      return;
    } else {
      const nextLength = displayedText.length + (isDeleting ? -1 : 1);
      const speed = isDeleting ? 42 : 72;
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentFullTitle.slice(0, nextLength));
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, titleIndex, prefersReducedMotion]);

  const getSocialIcon = (id: SocialLink['id']) => {
    switch (id) {
      case 'github':
        return <Github className="h-4.5 w-4.5" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />;
      case 'email':
        return <Mail className="h-4.5 w-4.5" aria-hidden="true" />;
    }
  };

  const staggerItem = (delay: number) =>
    prefersReducedMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden hero-radial-backdrop"
    >
      {/* Slowly drifting ambient aurora glows */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: '-6s' }}
        className="animate-aurora pointer-events-none absolute bottom-0 left-[5%] h-[340px] w-[340px] rounded-full bg-violet-600/10 blur-[110px]"
      />

      {/* Subtle hairline background geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-12 pb-20 lg:pt-16 lg:pb-24 min-h-[calc(100svh-72px)] flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left column: staggered entrance + scroll parallax */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: textParallaxY, opacity: heroOpacity }
            }
            className="lg:col-span-7 text-center lg:text-left"
          >
            <motion.p
              {...staggerItem(0.02)}
              className="text-sm font-medium tracking-[0.14em] text-blue-400"
            >
              {PROFILE.greeting}
            </motion.p>

            <motion.h1
              {...staggerItem(0.09)}
              className="mt-3 font-display text-[clamp(2.85rem,5.4vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
            >
              {PROFILE.fullName}
            </motion.h1>

            <motion.p
              {...staggerItem(0.16)}
              className="mt-4 font-display text-xl sm:text-2xl lg:text-[28px] font-semibold text-slate-200 tracking-[-0.015em]"
            >
              {PROFILE.designation}
            </motion.p>

            <motion.div
              {...staggerItem(0.22)}
              className="mt-2.5 h-7 flex items-center justify-center lg:justify-start"
            >
              <span
                className="text-base sm:text-lg font-medium bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent"
                aria-live="polite"
              >
                {displayedText}
              </span>
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink ml-1 inline-block h-5 w-[2px] bg-blue-400 rounded-full"
                />
              )}
            </motion.div>

            <motion.p
              {...staggerItem(0.28)}
              className="mt-6 max-w-[58ch] mx-auto lg:mx-0 text-[15px] sm:text-base leading-[1.72] text-slate-300/90"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary & secondary CTAs */}
            <motion.div
              {...staggerItem(0.35)}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <MagneticButton
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors shadow-[0_8px_28px_rgba(59,130,246,0.28)] whitespace-nowrap"
              >
                View My Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </MagneticButton>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#101626]/80 px-5 py-3 text-sm font-medium text-slate-100 hover:border-blue-500/50 hover:bg-[#141C30] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              {...staggerItem(0.42)}
              className="mt-9 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs text-slate-500 mr-1 hidden sm:inline">
                Connect
              </span>
              {PROFILE.socials.map((social) => {
                if (social.isPlaceholder) {
                  return (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() => onPlaceholderSocial(social)}
                      aria-label={`${social.label} profile (editable placeholder)`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#101626]/65 text-slate-300 hover:border-blue-500/45 hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all"
                    >
                      {getSocialIcon(social.id)}
                    </button>
                  );
                }

                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={
                      social.id === 'email'
                        ? `Email ${PROFILE.fullName}`
                        : `${social.label} profile of ${PROFILE.fullName}`
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#101626]/65 text-slate-300 hover:border-blue-500/45 hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all"
                  >
                    {getSocialIcon(social.id)}
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right column: floating replaceable developer portrait + scroll parallax */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion ? undefined : { y: portraitParallaxY }
            }
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[376px] lg:h-[376px]">
              {/* Soft ambient blue-violet glow */}
              <div
                aria-hidden="true"
                className="animate-aurora absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-violet-600/25 blur-3xl"
              />

              {/* Subtle decorative geometric rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-white/[0.07]"
              />
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute -inset-4 hidden sm:block rounded-full border border-dashed border-blue-400/20"
              />

              {/* Floating portrait container */}
              <div className="animate-float relative w-[238px] h-[238px] sm:w-[292px] sm:h-[292px] lg:w-[322px] lg:h-[322px] rounded-full p-[3px] bg-gradient-to-br from-blue-500/90 via-indigo-400/55 to-violet-500/90 shadow-[0_24px_64px_rgba(8,11,20,0.85)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#101626]">
                  {!imageError ? (
                    <img
                      src={PROFILE.portraitPath}
                      alt={`${PROFILE.fullName} — ${PROFILE.designation}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-center origin-bottom scale-[1.19]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131C31] via-[#0F1525] to-[#17122E] px-6 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-blue-400">
                        <UserRound className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <span className="mt-4 font-display text-3xl font-bold tracking-[0.06em] text-white">
                        {PROFILE.initials}
                      </span>
                      <span className="mt-1.5 text-xs text-slate-400">
                        Add your photo at
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] text-blue-300/90">
                        /images/profile.png
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Subtle floating technology labels */}
              {FLOATING_BADGES.map((badge, idx) => (
                <motion.div
                  key={badge.label}
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.8 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.42 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ animationDelay: `${idx * 0.45}s` }}
                  className={`animate-float-subtle hidden sm:flex items-center absolute ${badge.position} rounded-xl border border-white/[0.11] bg-[#101626]/90 backdrop-blur-md px-3.5 py-2 text-xs font-medium text-slate-200 shadow-lg`}
                >
                  {badge.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
