import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useCallback } from 'react';

/**
 * Premium gallery lightbox.
 * Props:
 *   images  — array of { src, alt }
 *   index   — currently open index (null = closed)
 *   onClose — () => void
 *   onChange — (newIndex) => void
 */
export default function Lightbox({ images, index, onClose, onChange }) {
  const isOpen = index !== null && index !== undefined;
  const img = isOpen ? images[index] : null;
  const hasPrev = isOpen && index > 0;
  const hasNext = isOpen && index < images.length - 1;

  const prev = useCallback(() => hasPrev && onChange(index - 1), [hasPrev, index, onChange]);
  const next = useCallback(() => hasNext && onChange(index + 1), [hasNext, index, onChange]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, prev, next, onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(10, 10, 10, 0.62)' }}
          onClick={onClose}
        >
          <button
            className="absolute top-6 right-6 z-10 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)' }}
            onClick={onClose}
            aria-label="Close"
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            <X size={18} strokeWidth={1.5} className="text-white/80" />
          </button>

          {hasPrev && (
            <button
              className="absolute left-5 z-10 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)' }}
              onClick={e => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.10)'}
            >
              <ChevronLeft size={22} strokeWidth={1.5} className="text-white/85" />
            </button>
          )}

          {hasNext && (
            <button
              className="absolute right-5 z-10 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)' }}
              onClick={e => { e.stopPropagation(); next(); }}
              aria-label="Next"
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.10)'}
            >
              <ChevronRight size={22} strokeWidth={1.5} className="text-white/85" />
            </button>
          )}

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative mx-16 my-10"
            style={{
              maxWidth: 'calc(100vw - 128px)',
              maxHeight: 'calc(100vh - 80px)',
              borderRadius: '8px',
              border: '1px solid rgba(240, 234, 224, 0.28)',
              boxShadow: '0 8px 48px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.06) inset',
              overflow: 'hidden',
            }}
            onClick={e => e.stopPropagation()}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                display: 'block',
                maxWidth: 'calc(100vw - 128px)',
                maxHeight: 'calc(100vh - 80px)',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
              }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15, duration: 0.25 }}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 font-body text-[11px] tracking-[0.16em] uppercase text-white/40 whitespace-nowrap"
            style={{ pointerEvents: 'none' }}
          >
            {img.alt}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
