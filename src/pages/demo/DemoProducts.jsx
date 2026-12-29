import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from '@/lib/SmartLink';
import InspirationCarousel from '@/components/products/InspirationCarousel';
import ProductDetail from '@/components/products/ProductDetail';
import { PRODUCT_CATEGORIES, ACTIVE_CATEGORY_KEYS } from '@/lib/siteNav';
import { PRODUCTS, INSPIRATION } from '@/data/products';
import { EASE, NextUp } from '@/components/demo/kit';

const inCat = (p, cat) => p.category === cat || (p.alsoIn || []).includes(cat);

/** Swatch card: hovering crossfades from the tile itself to the tile installed in a room. */
function ProductTile({ product, index, onOpen }) {
  const room = product.hero && product.hero !== product.image ? product.hero : null;
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: Math.min(index, 8) * 0.04, duration: 0.7, ease: EASE }}
      onClick={onOpen}
      className="group text-left"
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-muted">
        <img src={product.image} alt={product.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-all duration-[1100ms] ease-out group-hover:scale-105" />
        {room && (
          <img src={room} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-0 scale-110 transition-all duration-[1100ms] ease-out group-hover:opacity-100 group-hover:scale-100" />
        )}
        <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <span className="font-body text-[10px] tracking-[0.2em] uppercase text-white bg-black/40 backdrop-blur px-3 py-1.5">
            {room ? 'Seen installed' : 'View details'}
          </span>
          <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center"><ArrowUpRight size={15} /></span>
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-4 mt-4 border-b border-foreground/10 pb-4">
        <div>
          <h3 className="font-heading text-xl md:text-[1.6rem] font-light leading-tight">{product.title}</h3>
          <p className="font-body text-[10px] tracking-[0.18em] uppercase text-muted-foreground mt-1">{product.finish || product.collection || product.category}</p>
        </div>
        <span className="font-body text-[10px] tracking-[0.2em] text-muted-foreground">{String(index + 1).padStart(3, '0')}</span>
      </div>
    </motion.button>
  );
}

export default function DemoProducts() {
  const [params, setParams] = useSearchParams();
  const active = params.get('category') || 'All';
  const [open, setOpen] = useState(null);
  const setActive = (cat) => (cat === 'All' ? setParams({}) : setParams({ category: cat }));
  const location = useLocation();

  // Choosing a category (from the Products menu or a homepage card) lands right on its products.
  useEffect(() => {
    if (!params.get('category')) return;
    const t = setTimeout(() => {
      const el = document.getElementById('collection-top');
      const nav = window.innerWidth >= 768 ? 84 : 72;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - nav, behavior: 'auto' });
    }, 80);
    return () => clearTimeout(t);
  }, [location.key]);

  const visible = PRODUCTS.filter((p) => ACTIVE_CATEGORY_KEYS.includes(p.category));
  const list = (active === 'All' ? visible : visible.filter((p) => inCat(p, active))).map((p) =>
    p.categoryImage?.[active] ? { ...p, image: p.categoryImage[active] } : p
  );
  const slides = INSPIRATION.map((s) => {
    const p = visible.find((x) => x.id === s.product);
    return p && { ...p, slidePhoto: s.photo, slideFocus: s.focus };
  }).filter(Boolean);
  const label = PRODUCT_CATEGORIES.find((c) => c.cat === active)?.card || 'All Materials';

  return (
    <div className="bg-background">
      <InspirationCarousel slides={slides} />

      {/* Sticky filter bar */}
      <div id="collection-top" aria-hidden />
      <div id="collection" className="sticky top-[72px] md:top-[84px] z-30 bg-background/85 backdrop-blur-md border-y border-foreground/10 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {['All', ...PRODUCT_CATEGORIES.map((c) => c.cat)].map((cat) => {
            const n = cat === 'All' ? visible.length : visible.filter((p) => inCat(p, cat)).length;
            const on = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`shrink-0 relative font-body text-[11px] tracking-[0.14em] uppercase px-4 py-2 rounded-full transition-colors duration-300 ${
                  on ? 'text-background' : n ? 'text-foreground/70 hover:text-foreground' : 'text-foreground/30'
                }`}
              >
                {on && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ duration: 0.5, ease: EASE }} />}
                <span className="relative">
                  {cat === 'All' ? 'All' : PRODUCT_CATEGORIES.find((c) => c.cat === cat).card}
                  <sup className="ml-1 opacity-60">{n}</sup>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pt-14 pb-28">
        <div className="flex items-baseline justify-between mb-10">
          <AnimatePresence mode="wait">
            <motion.h2
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="font-heading font-light text-4xl md:text-6xl"
            >
              {label}
            </motion.h2>
          </AnimatePresence>
          <span className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground">{list.length} pieces</span>
        </div>
        {list.length === 0 ? (
          <div className="py-32 text-center border border-foreground/10">
            <p className="font-heading italic text-3xl font-light text-foreground/60">New arrivals coming soon</p>
            <p className="font-body text-sm text-muted-foreground mt-3">Our curators are sourcing the finest materials for this collection.</p>
            <Link
              to={`/contact?product=${encodeURIComponent(label)}`}
              className="inline-flex items-center gap-3 mt-8 font-body text-[12px] tracking-[0.18em] uppercase bg-foreground text-background px-8 py-4 hover:bg-[#2a2622] transition-colors"
            >
              Ask us about {label} <ArrowUpRight size={14} />
            </Link>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-14">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <ProductTile key={p.id + active} product={p} index={i} onOpen={() => setOpen(p)} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      <NextUp eyebrow="See it in real rooms" label="The Galleria" to="/gallery" image="/images/client/new/110-living-rooms-great-room-toil-crema-polished.jpg" />

      {open && <ProductDetail product={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
