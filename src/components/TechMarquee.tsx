const MARQUEE_ITEMS = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Mongoose',
  'JavaScript',
  'Python',
  'Tailwind CSS',
  'REST APIs',
  'Scikit-learn',
  'Pandas',
  'NumPy',
];

export function TechMarquee() {
  const track = (
    <div className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
      {MARQUEE_ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-8 sm:gap-12 text-xs sm:text-sm font-medium tracking-[0.04em] text-slate-400/90 whitespace-nowrap"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-label="Core technologies"
      className="group relative overflow-hidden border-t border-white/[0.06] bg-[#0A0E1A]/50 py-4.5"
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#080B14] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#080B14] to-transparent"
      />

      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {track}
        <div aria-hidden="true" className="contents">
          {track}
        </div>
      </div>
    </div>
  );
}
