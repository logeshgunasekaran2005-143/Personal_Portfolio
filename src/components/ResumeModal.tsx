import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Printer, Mail, MapPin, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { PROJECTS } from '../data/projects';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060B]/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-auto w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#101626] border border-white/[0.1] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="no-print flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4.5 w-4.5 text-blue-400 shrink-0" aria-hidden="true" />
                <h2
                  id="resume-modal-title"
                  className="text-base font-semibold text-white truncate"
                >
                  Resume Summary — {PROFILE.fullName}
                </h2>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-6 text-slate-200">
              <div className="border-b border-white/[0.08] pb-5">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-400">
                  {PROFILE.designation}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2">
                  Summary
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {PROFILE.intro}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2.5">
                  Education
                </h4>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-white">
                    {PROFILE.education.degree}
                  </p>
                  <p className="text-xs font-mono text-slate-400">
                    {PROFILE.education.graduationYear}
                  </p>
                </div>
                <p className="text-sm text-slate-300 mt-0.5">
                  {PROFILE.education.institution} · {PROFILE.education.location} · CGPA:{' '}
                  {PROFILE.education.cgpa}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2.5">
                  Internship Experience
                </h4>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-white">
                    {PROFILE.experience.role} · {PROFILE.experience.company}
                  </p>
                  <p className="text-xs font-mono text-slate-400">
                    {PROFILE.experience.duration}
                  </p>
                </div>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300 list-disc list-inside">
                  {PROFILE.experience.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2.5">
                  Selected Projects
                </h4>
                <div className="space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="text-sm font-semibold text-white">
                        {project.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2.5">
                  Technical Skills
                </h4>
                <div className="space-y-1.5 text-sm text-slate-300">
                  {SKILL_CATEGORIES.map((category) => (
                    <p key={category.id}>
                      <span className="font-medium text-white">
                        {category.title}:
                      </span>{' '}
                      {category.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div className="no-print rounded-xl bg-[#080B14] border border-white/[0.06] px-4 py-3 text-xs text-slate-400 leading-relaxed">
                To attach a custom PDF file directly to the Download Resume button,
                place your file at{' '}
                <span className="font-mono text-slate-200">public/resume.pdf</span>{' '}
                and set{' '}
                <span className="font-mono text-slate-200">hasPdfResume: true</span> in{' '}
                <span className="font-mono text-slate-200">src/data/profile.ts</span>.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
