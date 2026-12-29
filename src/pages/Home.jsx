// Homepage: hero, then the Curated Collections walk.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from '@/lib/SmartLink';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import { PRODUCTS } from '@/data/products';

const EASE = [0.22, 1, 0.36, 1];

/* ───────────────────────── 2. Curated Collections: pinned horizontal scroll ───────────────────────── */
const MATERIALS = [
  {
    name: 'Porcelain Tile',
    line: 'Marble, stone, wood, metal, cement-inspired tile for every surface.',
    img: '/images/client/new/110-living-rooms-great-room-toil-crema-polished.jpg',
    link: '/products?category=Porcelain+Tile',
  },
  {
    name: 'Slabs',
    line: 'Large-format slabs for floors, walls and countertops. The beauty of our slabs is that most are available in a tile format.',
    img: '/images/client/new/111-living-room-calacatta.jpg',
    link: '/products?category=Slabs',
  },
  {
    name: 'Glass & Marble Mosaic',
    line: 'Art for every surface and space.',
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
    line: 'Inlaid floors and patterns using porcelain, glass, marble and metal materials.',
    img: '/images/client/sicis/floor-p43.jpg',
    cat: 'Custom Borders & Medallions',
    fallback: '/gallery/art',
  },
  {
    name: 'Furnishing & Lighting',
    line: 'One design made into fabric, wallpaper and lighting.',
    img: '/images/client/sicis/focal-p278.jpg',
    cat: 'Furnishing & Lighting',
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

function CollectionIntro() {
  return (
    <div className="shrink-0 w-[80vw] md:w-[40vw] pr-6 snap-start">
      <h2 className="font-heading font-normal text-[3.4rem] md:text-7xl lg:text-8xl leading-[0.98] tracking-[-0.01em]">
        Curated
        <br />
        Collections
      </h2>
      <p className="font-heading italic text-4xl md:text-5xl lg:text-6xl text-[#c9b291] mt-4 leading-none">Get Inspired.</p>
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
        <CollectionIntro />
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
          <CollectionIntro />
          {MATERIALS.map((m, i) => <CollectionCard key={m.name} m={m} i={i} />)}
        </motion.div>
        <div className="absolute bottom-10 left-12 right-12 h-px bg-background/15">
          <motion.div style={{ scaleX: bar }} className="h-px bg-[#c9b291] origin-left" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */
// Per Wendy & Lesley (12/29): the homepage is the hero plus Curated Collections only.
export default function Home() {
  return (
    <div>
      <HeroSection />
      <Collection />
    </div>
  );
}
