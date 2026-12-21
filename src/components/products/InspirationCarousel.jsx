import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductDetail from './ProductDetail';

const FALLBACK_IMAGE = '/images/site/68ef85e26_generated_image.jpg';
const SLIDE_MS = 5000;

/**
 * Full-width "Get Inspired" hero. Cycles through the given products on an
 * endless loop; clicking a slide opens that product's detail popup.
 * A product's `hero` image (an installed photo) is used for the slide when present.
 */
export default function InspirationCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openProduct, setOpenProduct] = useState(null);

  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused || openProduct) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => clearInterval(t);
  }, [count, paused, openProduct]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  const current = count ? slides[index % count] : null;
  const slideImage = current ? current.hero || current.image : FALLBACK_IMAGE;

  return (
    <div
      className="relative h-[55vh] md:h-[65vh] overflow-hidden bg-foreground"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={current ? current.id : 'fallback'}
          src={slideImage}
          alt={current ? current.title : 'Curate Tile surfaces'}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 6, ease: 'linear' } }}
          className={`absolute inset-0 w-full h-full object-cover ${current ? 'cursor-pointer' : ''}`}
          onClick={() => current && setOpenProduct(current)}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/50 pointer-events-none" />

      <div className="absolute bottom-0 left-0 right-0 pb-10 md:pb-14 px-6 md:px-12 max-w-[1440px] mx-auto pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex items-end justify-between gap-6"
        >
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-light text-white tracking-[0.04em] leading-[1.08]">
            Get Inspired
          </h1>
          {current && (
            <button
              onClick={() => setOpenProduct(current)}
              className="pointer-events-auto hidden md:block font-body text-[11px] tracking-[0.18em] uppercase text-white/80 hover:text-white border-b border-white/40 pb-0.5 transition-colors"
            >
              {current.title} — View Details
            </button>
          )}
        </motion.div>

        {count > 1 && (
          <div className="mt-6 flex gap-2 pointer-events-auto">
            {slides.map((s, i) => (
              <button
                key={s.id}
                aria-label={`Show ${s.title}`}
                onClick={() => setIndex(i)}
                className={`h-[2px] transition-all duration-500 ${i === index ? 'w-10 bg-white' : 'w-5 bg-white/40 hover:bg-white/70'}`}
              />
            ))}
          </div>
        )}
      </div>

      {openProduct && (
        <ProductDetail product={openProduct} startPhoto={openProduct.hero} onClose={() => setOpenProduct(null)} />
      )}
    </div>
  );
}
