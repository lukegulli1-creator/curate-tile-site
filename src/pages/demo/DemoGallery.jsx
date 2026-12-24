import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from '@/lib/SmartLink';
import Lightbox from '@/components/gallery/Lightbox';
import { GALLERY_LINKS } from '@/lib/siteNav';
import { GALLERY_SOURCES } from '@/data/galleries';
import { TextHero, PageHero, ParallaxImg, Marquee, NextUp, Reveal, EASE } from '@/components/demo/kit';

const SUBTITLES = {
  '/gallery/kitchens': 'Culinary Spaces',
  '/gallery/bathrooms': 'Sanctuary & Ritual',
  '/gallery/bedrooms': 'Private Retreats',
  '/gallery/living-room': 'Gathering Spaces',
  '/gallery/statement-walls': 'Architectural Statements',
  '/gallery/stairs': 'Ascending in Style',
  '/gallery/outdoor-spaces': 'Exterior Living',
  '/gallery/pool-applications': 'Pool Tiles & Mosaic',
  '/gallery/commercial-spaces': 'Hospitality & Retail',
  '/gallery/art': 'Mosaic & Glass Artistry',
};
const rooms = () => GALLERY_LINKS.map((l) => ({ ...l, sub: SUBTITLES[l.path], images: GALLERY_SOURCES[l.path] || [] }));

/* ───────────── Galleria overview ───────────── */
export function DemoGalleryIndex() {
  const list = rooms();
  const total = list.reduce((n, r) => n + r.images.length, 0);
  return (
    <div className="bg-background">
      <TextHero
        eyebrow="Galleria"
        lines={['Spaces we', <>have <em className="italic">shaped.</em></>]}
        intro="Residential and commercial installations showcasing the transformative power of fine tile and architectural surfaces."
        aside={
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }} className="flex gap-10 md:pb-4">
            <div>
              <p className="font-heading font-light text-5xl md:text-6xl leading-none">{list.length}</p>
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-muted-foreground mt-2">Rooms</p>
            </div>
            <div>
              <p className="font-heading font-light text-5xl md:text-6xl leading-none">{total}</p>
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-muted-foreground mt-2">Photographs</p>
            </div>
          </motion.div>
        }
      />

      <Marquee items={list.map((r) => r.label)} className="py-8 border-y border-foreground/10 text-foreground/80" speed={55} />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {list.map((room, i) => (
          <Reveal key={room.path} delay={(i % 2) * 0.1} className={i === 0 ? 'md:col-span-2' : i % 3 === 2 ? 'md:translate-y-16' : ''}>
            <Link to={room.path} className="group block">
              <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[16/10] md:aspect-[21/9]' : 'aspect-[4/5] md:aspect-[4/4.6]'}`}>
                <ParallaxImg src={room.images[0]?.src} alt={room.label} amount={10} className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/20 transition-opacity duration-500" />
                <div className="absolute top-5 left-5 right-5 flex justify-between font-body text-[10px] tracking-[0.25em] text-white/75">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span>{room.images.length} PHOTOS</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-9 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-body text-[10px] tracking-[0.25em] uppercase text-white/60 mb-2">{room.sub}</p>
                    <h2 className="font-heading text-white font-light text-4xl md:text-6xl leading-none transition-transform duration-700 group-hover:translate-x-2">
                      {room.label}
                    </h2>
                  </div>
                  <span className="shrink-0 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="h-16" />
    </div>
  );
}

/* ───────────── Room page: same collage you approved, with the new frame around it ───────────── */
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
const mirror = (a) => a.replace(/"([^"]+)"/g, (_, r) => `"${r.split(' ').reverse().join(' ')}"`);
const SLOTS = 'abcdefgh'.split('');
function chunk(list) {
  const n = list.length;
  if (n <= 8) return [list];
  const g = Math.ceil(n / 8), base = Math.floor(n / g);
  let extra = n % g, i = 0;
  return Array.from({ length: g }, () => {
    const size = base + (extra-- > 0 ? 1 : 0);
    const part = list.slice(i, i + size);
    i += size;
    return part;
  });
}

function Tile({ img, onOpen, style, delay, className = '' }) {
  return (
    <motion.button
      initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay, duration: 1, ease: EASE }}
      onClick={onOpen}
      style={style}
      className={`group relative overflow-hidden cursor-zoom-in ${className}`}
    >
      <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <p className="absolute left-4 right-4 bottom-4 text-left font-body text-[12px] tracking-[0.04em] text-white opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
        {img.alt}
      </p>
    </motion.button>
  );
}

export function DemoGalleryRoom() {
  const { room } = useParams();
  const [lightbox, setLightbox] = useState(null);
  const list = rooms();
  const idx = list.findIndex((r) => r.path === `/gallery/${room === 'focal-walls' ? 'statement-walls' : room}`);
  if (idx < 0) return <Navigate to="/demo/gallery" replace />;
  const r = list[idx];
  const next = list[(idx + 1) % list.length];
  const [cover, ...rest] = r.images;
  const groups = chunk(rest.length ? rest : r.images);
  const base = rest.length ? 1 : 0;
  let offset = base;

  return (
    <div className="bg-background">
      <PageHero image={cover?.src} eyebrow={`Galleria · ${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`} lines={[r.label]} intro={`${r.sub} — ${r.images.length} photographs`} height="h-[78vh]" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="flex items-center justify-between mb-10 font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
          <Link to="/gallery" className="hover:text-foreground transition-colors">← All rooms</Link>
          <span>Tap any photo to enlarge</span>
        </div>

        <div className="hidden md:flex flex-col gap-3">
          {groups.map((group, g) => {
            const p = PATTERNS[group.length];
            const start = offset;
            offset += group.length;
            return (
              <div key={g} className="grid gap-3" style={{ gridTemplateAreas: g % 2 ? mirror(p.areas) : p.areas, gridTemplateColumns: p.cols, gridTemplateRows: p.rows }}>
                {group.map((img, i) => (
                  <Tile key={img.src} img={img} delay={i * 0.06} style={{ gridArea: SLOTS[i] }} onOpen={() => setLightbox(start + i)} />
                ))}
              </div>
            );
          })}
        </div>

        <div className="md:hidden grid grid-cols-2 gap-3">
          {r.images.slice(base).map((img, i) => (
            <Tile key={img.src} img={img} delay={0} className={i % 5 === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/5]'} onOpen={() => setLightbox(base + i)} />
          ))}
        </div>
      </div>

      <NextUp eyebrow="Next room" label={next.label} to={next.path} image={next.images[0]?.src} />
      <Lightbox images={r.images} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}
