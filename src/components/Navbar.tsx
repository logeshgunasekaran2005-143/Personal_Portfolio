import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { ScrollProgressBar } from './ScrollProgressBar';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onDownloadResume: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onDownloadResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`no-print sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B14]/82 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Styled brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label={PROFILE.fullName}
          className="group relative inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:rounded-lg"
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/80 via-indigo-500/60 to-violet-500/80 p-[1.5px] shadow-[0_4px_16px_rgba(59,130,246,0.22)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
          >
            <span className="flex h-full w-full items-center justify-center rounded-[6.5px] bg-[#0B101D]">
              <svg
                width="20"
                height="16"
                viewBox="0 0 28 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                <path
                  d="M4.5 6V17C4.5 17.8284 5.17157 18.5 6 18.5H10.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22.5 8.8C21.6 7 19.8 6 17.6 6C14.7 6 12.8 8.6 12.8 12.2C12.8 15.9 14.8 18.5 17.8 18.5C20.5 18.5 22.7 16.5 22.7 13.4V12.5H18.4"
                  stroke="url(#lg-nav-grad)"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient
                    id="lg-nav-grad"
                    x1="12.8"
                    y1="6"
                    x2="22.7"
                    y2="18.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#60A5FA" />
                    <stop offset="1" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </span>

          <span className="relative flex items-baseline gap-1 font-display text-[19px] font-bold tracking-[-0.02em]">
            <span className="text-white transition-colors duration-200 group-hover:text-slate-100">
              Logesh
            </span>
            <span className="animate-text-shimmer bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              G
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'active-nav-indicator'}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#101626]/70 text-slate-200 hover:text-white hover:border-white/[0.2] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-b border-white/[0.08] bg-[#0B101D]/96 backdrop-blur-xl px-5 pb-6 pt-3 shadow-2xl"
          >
            <div className="flex flex-col divide-y divide-white/[0.06]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                      isActive ? 'text-blue-400' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-blue-400"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadResume();
              }}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
      <ScrollProgressBar />
    </header>
  );
}
