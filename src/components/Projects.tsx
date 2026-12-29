import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { Reveal } from './Reveal';

interface ProjectsProps {
  onPlaceholderAction: (title: string, description: string, detail?: string) => void;
}

function TiltProjectCard({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const glowOpacity = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.16), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rawRotateY.set(((x - centerX) / centerX) * 4.5);
    rawRotateX.set(-((y - centerY) / centerY) * 4.5);
    mouseX.set(x);
    mouseY.set(y);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="group relative flex h-full flex-col rounded-2xl bg-[#101626] border border-white/[0.08] overflow-hidden hover:border-blue-500/45 transition-colors duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.28)]"
      >
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight, opacity: glowOpacity }}
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}

function ProjectThumbnail({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#131C32] via-[#0E1424] to-[#1A1432] text-center p-6 ${className}`}
      >
        <Layers className="h-8 w-8 text-blue-400/80" aria-hidden="true" />
        <p className="mt-3 text-sm font-medium text-slate-200 max-w-[26ch]">
          {project.shortTitle}
        </p>
        <p className="mt-1 font-mono text-[11px] text-slate-400">
          {project.editableAssetHint}
        </p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${className}`}
    />
  );
}

export function Projects({ onPlaceholderAction }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  const handlePlaceholderLink = (
    project: ProjectItem,
    type: 'github' | 'demo'
  ) => {
    onPlaceholderAction(
      type === 'github'
        ? 'Repository link placeholder'
        : 'Live demo link placeholder',
      type === 'github'
        ? `No GitHub repository URL has been published yet for "${project.shortTitle}". Add your verified repository link in src/data/projects.ts.`
        : `No live deployment URL has been published yet for "${project.shortTitle}". Add your verified demo link in src/data/projects.ts when deployed.`,
      `src/data/projects.ts → "${project.id}" → ${
        type === 'github' ? 'githubUrl' : 'liveDemoUrl'
      }`
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <p className="text-sm font-medium text-blue-400">Selected Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
            >
              Featured Projects
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] sm:text-base leading-relaxed text-slate-400">
              Full-stack web and machine learning projects built to explore
              practical software engineering workflows.
            </p>
          </Reveal>

          {/* Animated segmented filter control with shared layout pill */}
          <Reveal delay={0.08}>
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 rounded-xl bg-[#101626] border border-white/[0.08] p-1"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : 'project-filter-bg'
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-lg bg-blue-600 shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project grid with subtle 3D spring tilt & spotlight */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltProjectCard>
                  {/* Thumbnail button opens detail modal */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B14] text-left focus-visible:outline-offset-[-2px]"
                  >
                    <ProjectThumbnail project={project} />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101626]/70 via-transparent to-transparent opacity-35"
                    />
                  </button>

                  {/* Content */}
                  <div className="relative z-20 flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-blue-400">
                      {project.category}
                    </p>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:text-blue-300 transition-colors"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {project.description}
                    </p>

                    {/* Clean unboxed technology list */}
                    <p className="mt-5 pt-4 border-t border-white/[0.07] text-xs font-mono text-slate-400 leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>

                    {/* Actions */}
                    <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-white/[0.24] hover:text-white transition-colors whitespace-nowrap"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          GitHub
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePlaceholderLink(project, 'github')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-white/[0.24] hover:text-white transition-colors whitespace-nowrap"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          GitHub
                        </button>
                      )}

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePlaceholderLink(project, 'demo')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </TiltProjectCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project detail lightbox modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060B]/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative my-auto w-full max-w-2xl rounded-2xl bg-[#101626] border border-white/[0.1] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] w-full bg-[#080B14] overflow-hidden flex items-center justify-center">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#080B14]/80 text-white backdrop-blur-md border border-white/[0.15] hover:bg-[#080B14] transition-colors"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs font-medium text-blue-400">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white leading-snug"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {selectedProject.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-blue-400 shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 pt-4 border-t border-white/[0.08] text-xs font-mono text-slate-400">
                  {selectedProject.technologies.join(' · ')}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white hover:border-white/[0.28] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Repository
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const project = selectedProject;
                        setSelectedProject(null);
                        handlePlaceholderLink(project, 'github');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white hover:border-white/[0.28] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Repository
                    </button>
                  )}

                  {selectedProject.liveDemoUrl ? (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const project = selectedProject;
                        setSelectedProject(null);
                        handlePlaceholderLink(project, 'demo');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
