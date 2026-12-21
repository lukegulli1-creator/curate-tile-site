import { motion } from 'framer-motion';
import { useState } from 'react';
import Lightbox from './Lightbox';

/**
 * Curated collage for any number of images. Images are split into groups of
 * 5–8 and each group gets its own grid pattern, so long galleries keep the
 * same editorial look all the way down.
 */
const PATTERNS = {
  1: { areas: '"a"', cols: '1fr', rows: '520px' },
  2: { areas: '"a b"', cols: '1.4fr 1fr', rows: '440px' },
  3: { areas: '"a b" "a c"', cols: '1.6fr 1fr', rows: '300px 300px' },
  4: { areas: '"a a b c" "a a d d"', cols: 'repeat(4, 1fr)', rows: '290px 290px' },
  5: { areas: '"a a b c" "a a d e"', cols: 'repeat(4, 1fr)', rows: '290px 290px' },
  6: { areas: '"a a b c" "a a d c" "e e f f"', cols: 'repeat(4, 1fr)', rows: 'repeat(3, 280px)' },
  7: { areas: '"a a b c" "a a d c" "e f f g"', cols: 'repeat(4, 1fr)', rows: 'repeat(3, 280px)' },
  8: { areas: '"a a b c" "a a d e" "f g g h"', cols: 'repeat(4, 1fr)', rows: 'repeat(3, 280px)' },
};
// Alternate groups are mirrored so the rhythm changes as you scroll.
const mirror = (areas) =>
  areas.replace(/"([^"]+)"/g, (_, row) => `"${row.split(' ').reverse().join(' ')}"`);
const SLOTS = 'abcdefgh'.split('');

function chunk(list) {
  const n = list.length;
  if (n <= 8) return [list];
  const groups = Math.ceil(n / 8);
  const base = Math.floor(n / groups);
  let extra = n % groups;
  const out = [];
  let i = 0;
  for (let g = 0; g < groups; g++) {
    const size = base + (extra-- > 0 ? 1 : 0);
    out.push(list.slice(i, i + size));
    i += size;
  }
  return out;
}

export default function GalleryLayout({ title, subtitle, images }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const groups = chunk(images);
  let offset = 0;

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        className="mb-14"
      >
        <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-3">
          {subtitle}
        </span>
        <h1 className="font-heading text-5xl md:text-7xl font-light tracking-[0.04em]">{title}</h1>
      </motion.div>

      {images.length === 0 && (
        <div className="py-32 text-center border-t border-secondary/50">
          <p className="font-heading text-2xl font-light text-muted-foreground mb-3">New projects coming soon</p>
          <p className="font-body text-sm text-muted-foreground">We are photographing our latest installations.</p>
        </div>
      )}

      {/* Desktop collage */}
      <div className="hidden md:flex flex-col gap-3">
        {groups.map((group, g) => {
          const p = PATTERNS[group.length];
          const start = offset;
          offset += group.length;
          return (
            <div
              key={g}
              className="grid gap-3"
              style={{
                gridTemplateAreas: g % 2 ? mirror(p.areas) : p.areas,
                gridTemplateColumns: p.cols,
                gridTemplateRows: p.rows,
              }}
            >
              {group.map((img, i) => (
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.06, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                  className="overflow-hidden cursor-pointer border border-secondary/50 hover:border-secondary transition-colors duration-300 group"
                  style={{ gridArea: SLOTS[i] }}
                  onClick={() => setLightboxIndex(start + i)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform [transition-duration:1400ms] ease-out group-hover:scale-[1.05]"
                  />
                </motion.div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Mobile — 2-column grid */}
      <div className="md:hidden grid grid-cols-2 gap-3">
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`overflow-hidden cursor-pointer border border-secondary/50 group ${i % 5 === 0 || (i === images.length - 1 && i % 5 % 2 === 1) ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/5]'}`}
            onClick={() => setLightboxIndex(i)}
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          </motion.div>
        ))}
      </div>

      <Lightbox images={images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />
    </div>
  );
}
