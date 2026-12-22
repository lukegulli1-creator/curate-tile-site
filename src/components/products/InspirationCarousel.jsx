import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductDetail from './ProductDetail';

const FALLBACK_IMAGE = '/images/site/68ef85e26_generated_image.jpg';
const SLIDE_MS = 7000;
const FADE_S = 1.8;

const pad = (n) => String(n).padStart(2, '0');

/**
 * Full-bleed "Get Inspired" slideshow. Advances on its own in an endless loop
 * (pauses while hovered). Each slide is an installed photo; clicking it opens
 * that product's details on the same photo.
 */
export default function InspirationCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openProduct, setOpenProduct] = useState(null);
  const reduceMotion = useReducedMotion();

  const count = slides.length;
  const current = count ? slides[index % count] : null;
  const photoOf = (s) => s.slidePhoto || s.hero || s.image;

  useEffect(() => {
    if (count < 2 || paused || openProduct) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => clearTimeout(t);
  }, [count, paused, openProduct, index]);

  // Load the next photo ahead of time so each cross-fade is seamless.
  useEffect(() => {
    if (count < 2) return;
    const img = new Image();
    img.src = photoOf(slides[(index + 1) % count]);
  }, [index, count, slides]);

  const open = () => current && setOpenProduct(current);
  // Slow "Ken Burns" drift; alternates direction from slide to slide.
  const [fromX, toX] = index % 2 === 0 ? ['0%', '-1.5%'] : ['-1.5%', '0%'];

  return (
    <section
      className="relative h-[72vh] md:h-[86vh] min-h-[520px] overflow-hidden bg-[#141210] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Get Inspired"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={current ? `${current.id}-${index}` : 'fallback'}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_S, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.img
            src={current ? photoOf(current) : FALLBACK_IMAGE}
            alt={current ? `${current.title} installed` : 'Curate Tile surfaces'}
            style={{ objectPosition: current?.slideFocus || '50% 50%' }}
            className={`absolute inset-0 w-full h-full object-cover ${current ? 'cursor-pointer' : ''}`}
            initial={reduceMotion ? false : { scale: 1.12, x: fromX }}
            animate={reduceMotion ? undefined : { scale: 1.02, x: toX }}
            transition={{ duration: SLIDE_MS / 1000 + FADE_S, ease: 'linear' }}
            onClick={open}
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft vignette: keeps the photo luminous while the type stays legible */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.35)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 pointer-events-none bg-gradient-to-b from-black/25 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 pointer-events-none">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pb-10 md:pb-16">
          <div className="flex items-end justify-between gap-8">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading text-5xl md:text-7xl lg:text-[6.5rem] font-light text-white tracking-[0.02em] leading-[0.95]"
              >
                Get Inspired
              </motion.h1>

              <div className="mt-5 md:mt-7 h-12 md:h-14 relative">
                <AnimatePresence mode="wait">
                  {current && (
                    <motion.button
                      key={current.id}
                      onClick={open}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-auto group text-left"
                    >
                      <span className="block font-body text-[10px] md:text-[11px] tracking-[0.32em] uppercase text-white/60">
                        {current.category}
                      </span>
                      <span className="mt-1.5 flex items-center gap-3 font-heading text-xl md:text-2xl text-white">
                        {current.title}
                        <span className="flex items-center gap-1.5 font-body text-[10px] tracking-[0.25em] uppercase text-white/70 group-hover:text-white transition-colors">
                          View
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {count > 1 && (
              <div className="hidden md:block font-body text-white/80 text-xs tracking-[0.3em] tabular-nums pb-2">
                <span className="text-white">{pad(index + 1)}</span>
                <span className="mx-3 inline-block w-8 h-px bg-white/40 align-middle" />
                {pad(count)}
              </div>
            )}
          </div>

          {count > 1 && (
            <div className="mt-8 md:mt-10 flex gap-2 md:gap-3 pointer-events-auto">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  aria-label={`Show ${s.title}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className="relative h-6 flex-1 max-w-[72px] group"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px bg-white/30 group-hover:bg-white/60 transition-colors" />
                  {i < index && <span className="absolute inset-x-0 top-1/2 h-px bg-white/70" />}
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute left-0 top-1/2 h-px w-full bg-white origin-left"
                      initial={{ scaleX: paused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {openProduct && (
        <ProductDetail
          product={openProduct}
          startPhoto={openProduct.slidePhoto || openProduct.hero}
          onClose={() => setOpenProduct(null)}
        />
      )}
    </section>
  );
}
