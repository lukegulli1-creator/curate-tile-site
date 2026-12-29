// Homepage: hero, then the philosophy, collection, rooms, library, inspiration and invitation sections.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from '@/lib/SmartLink';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import { PRODUCTS, INSPIRATION } from '@/data/products';
import {
  KITCHENS, BATHROOMS, LIVING_ROOMS, STATEMENT_WALLS, POOLS, COMMERCIAL, BEDROOMS, ART, STAIRS, OUTDOOR,
} from '@/data/galleries';

const EASE = [0.22, 1, 0.36, 1];

/* ───────────────────────── 1. Manifesto: words light up as you scroll ───────────────────────── */
const MANIFESTO =
  'We choose surfaces the way a gallery chooses art. Porcelain, stone, glass and mosaic from Italy and around the world, selected one by one for the rooms they will become.';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.28em]">
      {children}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = MANIFESTO.split(' ');
  return (
    <section ref={ref} className="relative py-32 md:py-48">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-3">
          <span className="font-body text-[11px] tracking-[0.3em] uppercase text-muted-foreground">
            The Philosophy
          </span>
          <div className="mt-4 w-12 h-px bg-foreground/30" />
        </div>
        <p className="md:col-span-9 font-heading text-[2rem] md:text-[3.4rem] leading-[1.15] tracking-[0.01em] font-light">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── 2. The Collection: pinned horizontal scroll ───────────────────────── */
const MATERIALS = [
  {
    name: 'Porcelain Tile',
    line: 'Marble-inspired, stone-inspired and terrazzo porcelain in every finish.',
    img: '/images/client/new/110-living-rooms-great-room-toil-crema-polished.jpg',
    link: '/products?category=Porcelain+Tile',
  },
  {
    name: 'Slabs',
    line: 'Large-format porcelain slabs for book-matched walls, islands and floors.',
    img: '/images/client/new/111-living-room-calacatta.jpg',
    link: '/products?category=Slabs',
  },
  {
    name: 'Glass & Marble Mosaic',
    line: 'SICIS mosaic, set by hand into walls, floors and works of art.',
    img: '/images/client/sicis/focal-p186.jpg',
    cat: 'Glass & Marble Mosaic',
    fallback: '/gallery/art',
  },
  {
    name: 'Gem Glass',
    line: 'Backlit glass that turns a wall into a source of light and color.',
    img: '/images/client/new/086-gem-glass-mosaic-focal-wall.jpg',
    link: '/products?category=Slabs',
  },
  {
    name: 'Custom Borders & Medallions',
    line: 'Inlaid floors and patterns, cut to the room.',
    img: '/images/client/sicis/floor-p43.jpg',
    cat: 'Custom Borders & Medallions',
    fallback: '/gallery/art',
  },
  {
    name: 'Custom Furnishing & Lighting',
    line: 'Furniture and light made from the same materials as the walls.',
    img: '/images/client/sicis/focal-p278.jpg',
    cat: 'Custom Furnishing & Lighting',
    fallback: '/gallery/living-room',
  },
];

// A category panel links to its products once there are any; until then to the photos that show it.
const linkFor = (m) =>
  m.link ||
  (PRODUCTS.some((p) => p.category === m.cat || (p.alsoIn || []).includes(m.cat))
    ? `/products?category=${encodeURIComponent(m.cat)}`
    : m.fallback);

// Phones get a swipeable row; computers get the pinned, scroll-driven walk.
function useIsPhone() {
  const q = '(max-width: 767px)';
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setPhone(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return phone;
}

function CollectionIntro({ hint }) {
  return (
    <div className="shrink-0 w-[80vw] md:w-[34vw] pr-6 snap-start">
      <span className="font-body text-[11px] tracking-[0.3em] uppercase text-background/50">The Collection</span>
      <h2 className="font-heading font-light text-5xl md:text-7xl leading-[1.02] mt-6">
        Six worlds
        <br />
        <em className="italic text-[#c9b291]">of surface.</em>
      </h2>
      <p className="font-body text-sm text-background/60 mt-8 max-w-xs leading-relaxed">{hint}</p>
    </div>
  );
}

function CollectionCard({ m, i }) {
  return (
    <Link to={linkFor(m)} className="group relative shrink-0 w-[80vw] md:w-[46vw] h-[62vh] md:h-[68vh] overflow-hidden snap-start">
      <img src={m.img} alt={m.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
      <div className="absolute top-6 left-6 right-6 flex justify-between font-body text-[11px] tracking-[0.3em] text-white/70">
        <span>{String(i + 1).padStart(2, '0')}</span>
        <span>/ {String(MATERIALS.length).padStart(2, '0')}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
        <h3 className="font-heading text-white font-light text-4xl md:text-6xl leading-none tracking-[0.01em]">{m.name}</h3>
        <div className="flex items-end justify-between gap-6 mt-5">
          <p className="font-body text-[13px] text-white/75 max-w-sm leading-relaxed">{m.line}</p>
          <span className="shrink-0 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-45">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Collection() {
  return useIsPhone() ? <CollectionSwipe /> : <CollectionPinned />;
}

// Phone: native sideways swipe with snap points, plus a progress bar.
function CollectionSwipe() {
  const row = useRef(null);
  const [progress, setProgress] = useState(0);
  const onScroll = () => {
    const el = row.current;
    if (el) setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  return (
    <section className="relative bg-foreground text-background py-20">
      <div ref={row} onScroll={onScroll} className="no-scrollbar flex items-center gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-6 px-6 overscroll-x-contain">
        <CollectionIntro hint="Swipe to walk the collection, from everyday porcelain to one-of-a-kind mosaic." />
        {MATERIALS.map((m, i) => <CollectionCard key={m.name} m={m} i={i} />)}
        <div className="shrink-0 w-2" aria-hidden />
      </div>
      <div className="mx-6 mt-10 h-px bg-background/15">
        <div className="h-px bg-[#c9b291] origin-left transition-transform duration-150" style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
      </div>
    </section>
  );
}

// Computer: the section pins while scrolling down moves the row sideways.
function CollectionPinned() {
  const section = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  useLayoutEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, []);
  // A sideways trackpad swipe over the row moves it too (by scrolling the page).
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const r = el.getBoundingClientRect();
      const atStart = r.top >= -1 && e.deltaX < 0;
      const atEnd = r.bottom <= window.innerHeight + 1 && e.deltaX > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      window.scrollBy(0, e.deltaX);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section ref={section} className="relative bg-foreground text-background" style={{ height: `${MATERIALS.length * 75 + 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-10 pl-12 pr-[10vw] will-change-transform">
          <CollectionIntro hint="Keep scrolling to walk the collection, from everyday porcelain to one-of-a-kind mosaic." />
          {MATERIALS.map((m, i) => <CollectionCard key={m.name} m={m} i={i} />)}
        </motion.div>
        <div className="absolute bottom-10 left-12 right-12 h-px bg-background/15">
          <motion.div style={{ scaleX: bar }} className="h-px bg-[#c9b291] origin-left" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 3. Rooms: hover a room, the photo changes ───────────────────────── */
const ROOMS = [
  { name: 'Kitchens', path: '/gallery/kitchens', photos: KITCHENS },
  { name: 'Bathrooms', path: '/gallery/bathrooms', photos: BATHROOMS },
  { name: 'Living Rooms', path: '/gallery/living-room', photos: LIVING_ROOMS },
  { name: 'Statement Walls', path: '/gallery/statement-walls', photos: STATEMENT_WALLS },
  { name: 'Bedrooms', path: '/gallery/bedrooms', photos: BEDROOMS },
  { name: 'Pools', path: '/gallery/pool-applications', photos: POOLS },
  { name: 'Commercial', path: '/gallery/commercial-spaces', photos: COMMERCIAL },
  { name: 'Stairs', path: '/gallery/stairs', photos: STAIRS },
  { name: 'Outdoor', path: '/gallery/outdoor-spaces', photos: OUTDOOR },
  { name: 'Art', path: '/gallery/art', photos: ART },
];

function Rooms() {
  const [active, setActive] = useState(0);
  const room = ROOMS[active];
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between mb-14 md:mb-20">
          <div>
            <span className="font-body text-[11px] tracking-[0.3em] uppercase text-muted-foreground">The Galleria</span>
            <h2 className="font-heading font-light text-5xl md:text-7xl leading-[1.02] mt-5">
              Room <em className="italic">by</em> room.
            </h2>
          </div>
          <Link to="/gallery" className="hidden md:flex items-center gap-3 font-body text-[12px] tracking-[0.15em] uppercase hover:gap-5 transition-all">
            All galleries <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <ul className="md:col-span-5 border-t border-foreground/15">
            {ROOMS.map((r, i) => (
              <li key={r.name} className="border-b border-foreground/15">
                <Link
                  to={r.path}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center md:items-baseline justify-between gap-4 py-3 md:py-5"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-body text-[11px] tracking-[0.2em] text-muted-foreground w-6">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={`font-heading text-3xl lg:text-[2.6rem] leading-none whitespace-nowrap transition-all duration-500 ${
                        active === i ? 'md:italic md:translate-x-3 text-foreground' : 'text-foreground md:text-foreground/35'
                      }`}
                    >
                      {r.name}
                    </span>
                  </span>
                  <span className={`hidden md:inline font-body text-[11px] tracking-[0.2em] transition-opacity duration-300 ${active === i ? 'opacity-100' : 'opacity-0'}`}>
                    {r.photos.length} PHOTOS →
                  </span>
                  {/* Phones can't hover, so each room shows its own photo instead */}
                  <img src={r.photos[0]?.src} alt="" loading="lazy" className="md:hidden w-16 h-16 object-cover shrink-0" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block md:col-span-7 md:sticky md:top-28">
            <div className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-muted">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={room.name}
                  src={room.photos[0]?.src}
                  alt={room.photos[0]?.alt}
                  initial={{ opacity: 0, scale: 1.12, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/60 to-transparent">
                <p className="font-body text-[12px] tracking-[0.08em] text-white/90">{room.photos[0]?.alt}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3">
              {room.photos.slice(1, 4).map((p, i) => (
                <motion.div
                  key={room.name + i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease: EASE }}
                  className="aspect-square overflow-hidden"
                >
                  <img src={p.src} alt={p.alt} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 4. Swatch wall: columns drift at different speeds ───────────────────────── */
function SwatchWall() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const swatches = PRODUCTS.filter((p) => p.category === 'Porcelain Tile' && p.image).map((p) => ({ src: p.image, title: p.title }));
  const total = Math.floor(PRODUCTS.length / 10) * 10; // shown as e.g. "100+"
  const cols = 5;
  const columns = Array.from({ length: cols }, (_, c) => swatches.filter((_, i) => i % cols === c));
  const speeds = [-180, 120, -260, 160, -140];
  const ys = speeds.map((s) => useTransform(scrollYProgress, [0, 1], [s, -s])); // eslint-disable-line react-hooks/rules-of-hooks

  return (
    <section ref={ref} className="relative h-[120vh] overflow-hidden bg-[#1a1714]">
      <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-5 gap-3 px-3 -top-[20%]">
        {columns.map((col, c) => (
          <motion.div key={c} style={{ y: ys[c] }} className={`flex flex-col gap-3 ${c > 2 ? 'hidden md:flex' : ''}`}>
            {[...col, ...col].map((s, i) => (
              <div key={i} className="aspect-square overflow-hidden">
                <img src={s.src} alt={s.title} loading="lazy" className="w-full h-full object-cover opacity-70" />
              </div>
            ))}
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,23,20,0.92)_0%,rgba(26,23,20,0.55)_45%,rgba(26,23,20,0.2)_100%)]" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 text-white">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-body text-[11px] tracking-[0.3em] uppercase text-white/60"
        >
          The Library
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
          className="font-heading font-light text-[5rem] md:text-[10rem] leading-none mt-4"
        >
          {total}+
        </motion.h2>
        <p className="font-heading italic text-2xl md:text-4xl text-[#e3d3b8] mt-2">surfaces, one curated collection.</p>
        <Link
          to="/products"
          className="mt-12 inline-flex items-center gap-3 font-body text-[12px] tracking-[0.18em] uppercase bg-white text-black px-9 py-4 hover:bg-[#e3d3b8] transition-colors duration-300"
        >
          Browse every product <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────── 5. Get Inspired: endless strip + giant outlined word ───────────────────────── */
function InspiredStrip() {
  const photos = INSPIRATION.slice(0, 14);
  const row = [...photos, ...photos];
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <style>{`@keyframes ct-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <div className="relative">
        <div className="flex gap-4 w-max" style={{ animation: 'ct-marquee 70s linear infinite' }}>
          {row.map((p, i) => (
            <Link key={i} to="/products" className="group shrink-0 w-[62vw] md:w-[26vw] aspect-[3/4] overflow-hidden">
              <img src={p.photo} alt="" loading="lazy" style={{ objectPosition: p.focus }} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </Link>
          ))}
        </div>
        <h2
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading font-light text-[15vw] leading-none text-white whitespace-nowrap tracking-[-0.01em]"
          style={{ textShadow: '0 4px 40px rgba(0,0,0,0.45)' }}
        >
          Get Inspired
        </h2>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="font-body text-sm text-foreground/70 max-w-md">
          Every product, shown where it belongs: installed in real rooms, so you can see it before you choose it.
        </p>
        <Link to="/products" className="flex items-center gap-3 font-body text-[12px] tracking-[0.15em] uppercase hover:gap-5 transition-all">
          See the slideshow <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────── 6. Closing invitation: parallax full-bleed ───────────────────────── */
function Invitation() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  return (
    <section ref={ref} className="relative h-[90vh] overflow-hidden">
      <motion.img
        style={{ y }}
        src="/images/client/new/088-gem-glass-mosaic-pool.jpg"
        alt="SICIS Gem Glass spa pool"
        className="absolute inset-0 w-full h-[130%] -top-[15%] object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
        <span className="font-body text-[11px] tracking-[0.3em] uppercase text-white/70">By appointment</span>
        <h2 className="font-heading font-light text-5xl md:text-8xl leading-[1.02] mt-6 max-w-4xl">
          See it, touch it,
          <br />
          <em className="italic">feel the difference.</em>
        </h2>
        <p className="font-body text-sm text-white/75 max-w-md mt-8">
          Visit our showroom for a private viewing of our curated selection of Italian surfaces and architectural materials.
        </p>
        <Link
          to="/contact"
          className="mt-10 inline-flex items-center gap-3 font-body text-[12px] tracking-[0.18em] uppercase border border-white px-9 py-4 hover:bg-white hover:text-black transition-all duration-300"
        >
          Request a Private Viewing <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <Manifesto />
      <Collection />
      <Rooms />
      <SwatchWall />
      <InspiredStrip />
      <Invitation />
    </div>
  );
}
