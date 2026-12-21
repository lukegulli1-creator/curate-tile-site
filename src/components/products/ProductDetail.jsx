import { useEffect, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const specs = (product) => [
  { label: 'Finish', value: product.finish },
  { label: 'Dimensions', value: product.dimensions },
  { label: 'Thickness', value: product.thickness },
  { label: 'Origin', value: product.origin },
  { label: 'Collection', value: product.collection },
].filter((s) => s.value);

export default function ProductDetail({ product, onClose, startPhoto }) {
  const specList = specs(product);
  const photos = [...new Set([product.image, ...(product.gallery || [])].filter(Boolean))];
  // Opened from the slideshow: start on the photo the viewer clicked.
  const [activePhoto, setActivePhoto] = useState(Math.max(0, photos.indexOf(startPhoto)));

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[6px] flex items-center justify-center p-4 md:p-8"
        onClick={(e) => { e.stopPropagation(); onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className="bg-card w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col md:flex-row shadow-[0_32px_80px_rgba(0,0,0,0.22)] rounded-sm"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image Panel */}
          <div className="relative w-full md:w-[52%] flex-shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[520px] overflow-hidden bg-muted">
            <AnimatePresence initial={false}>
              <motion.img
                key={photos[activePhoto]}
                src={photos[activePhoto]}
                alt={product.title}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />

            {/* Photo thumbnails: tile swatch and installed shots */}
            {photos.length > 1 && (
              <div className="absolute left-4 right-4 bottom-4 flex gap-2 overflow-x-auto [scrollbar-width:none]">
                {photos.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setActivePhoto(i)}
                    aria-label={`Show photo ${i + 1}`}
                    className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 overflow-hidden border-2 transition-all duration-300 ${
                      i === activePhoto ? 'border-white' : 'border-white/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Content Panel */}
          <div className="flex flex-col flex-1 overflow-y-auto">
            <div className="flex justify-end px-8 pt-8 pb-2">
              <button
                onClick={onClose}
                className="group w-9 h-9 flex items-center justify-center border border-secondary/60 hover:border-foreground transition-colors duration-300 rounded-sm"
                aria-label="Close"
              >
                <X size={15} strokeWidth={1.4} className="text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
              </button>
            </div>

            <div className="px-8 md:px-12 pb-12 flex flex-col flex-1">
              <div className="mb-8">
                <span className="font-body text-[10px] tracking-[0.28em] text-muted-foreground uppercase block mb-4">
                  {product.category}
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-light tracking-[0.03em] leading-[1.1] mb-5">
                  {product.title}
                </h2>
                {product.description && (
                  <p className="font-body text-[13px] text-muted-foreground leading-[1.85] max-w-sm">{product.description}</p>
                )}
              </div>

              {specList.length > 0 && (
                <div className="flex-1">
                  <span className="font-body text-[10px] tracking-[0.28em] text-muted-foreground uppercase block mb-5">
                    Specifications
                  </span>
                  <div>
                    {specList.map((spec, i) => (
                      <div key={spec.label}>
                        <div className="flex items-baseline justify-between py-4">
                          <span className="font-body text-[11px] tracking-[0.16em] uppercase text-muted-foreground">{spec.label}</span>
                          <span className="font-body text-[13px] text-foreground text-right ml-6">{spec.value}</span>
                        </div>
                        {i < specList.length - 1 && <div className="h-px bg-secondary/50" />}
                      </div>
                    ))}
                  </div>
                  <div className="h-px bg-secondary/50" />
                </div>
              )}

              <div className="mt-10">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.title)}`}
                  onClick={onClose}
                  className="group inline-flex items-center gap-4 font-body text-[11px] tracking-[0.22em] uppercase border border-foreground px-8 py-5 hover:bg-foreground hover:text-background transition-all duration-500 w-full justify-between"
                >
                  <span>Inquire About This Material</span>
                  <span className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                    <ArrowRight size={14} strokeWidth={1.4} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
