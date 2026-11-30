import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';
import { AdmissionFormFields } from './AdmissionFormFields';

export function AdmissionModal({
  open,
  onClose,
  defaultGrade,
  defaultBranch,
  settings,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admission-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-academy-indigoDeep/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-academy-indigo/15 bg-academy-alabaster p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-academy-slateLight pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={SCHOOL_INFO.images.logo}
                  alt="M.S. Academy Logo"
                  className="h-12 w-12 rounded-xl border border-academy-gold object-cover"
                />
                <div>
                  <h3
                    id="admission-modal-title"
                    className="font-display text-2xl font-bold text-academy-indigo"
                  >
                    Apply to {settings?.schoolName || SCHOOL_INFO.name}
                  </h3>
                  <p className="text-xs font-medium text-academy-slate">
                    {SCHOOL_INFO.shortAddress}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close admission dialog"
                className="rounded-xl p-2 text-academy-slate transition-colors hover:bg-academy-slateLight hover:text-academy-indigo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <AdmissionFormFields
              defaultGrade={defaultGrade}
              defaultBranch={defaultBranch}
              compact
              settings={settings}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
