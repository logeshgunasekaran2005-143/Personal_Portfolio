import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Info } from 'lucide-react';

export interface NoticeState {
  title: string;
  description: string;
  detail?: string;
}

interface NoticeModalProps {
  notice: NoticeState | null;
  onClose: () => void;
}

export function NoticeModal({ notice, onClose }: NoticeModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!notice) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060B]/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-2xl bg-[#101626] border border-white/[0.1] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
                  <Info className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3
                  id="notice-modal-title"
                  className="text-lg font-semibold text-white"
                >
                  {notice.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {notice.description}
            </p>

            {notice.detail && (
              <p className="mt-3 rounded-xl bg-[#080B14] px-3.5 py-2.5 font-mono text-xs text-slate-300 break-all border border-white/[0.06]">
                {notice.detail}
              </p>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
