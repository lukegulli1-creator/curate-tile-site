import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { img } from '@/lib/img';

const IMG_APPROACH   = img('286291962_generated_image.jpg');
const IMG_PHILOSOPHY = img('ec0506317_generated_image.jpg');
const IMG_COLLECTION = img('71c40913b_generated_image.jpg');

const CURATED_ITEMS = [
  { label: 'Porcelain Slabs',       desc: 'Large-format surfaces of extraordinary scale and clarity.' },
  { label: 'Porcelain Tile',        desc: 'Refined patterns and textures for every architectural application.' },
  { label: 'Glass Panels',          desc: 'Luminous surfaces that transform light and space.' },
  { label: 'Glass Mosaics',         desc: 'Artisan micro-mosaic compositions with unrivalled depth.' },
  { label: 'Custom Inlays',         desc: 'Bespoke geometric and freeform inlay work for signature spaces.' },
  { label: 'Luxury Furnishings',    desc: 'Curated furniture and lighting by leading European ateliers.' },
  { label: 'Architectural Surfaces',desc: 'Facades, cladding, and feature walls engineered to last generations.' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
});

export default function About() {
  return (
    <div className="pt-20 md:pt-24 min-h-screen bg-background">

      {/* ── Page Header ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="py-14 md:py-20 border-b border-secondary/50"
        >
          <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-4">
            About Curate Tile
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-normal tracking-[0.04em] leading-[1.08] max-w-3xl">
            Where Exceptional
            <br />
            Materials Meet Vision
          </h1>
        </motion.div>
      </div>

      {/* ── Design Philosophy ── */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          <motion.div {...fade()} className="md:col-span-7 relative overflow-hidden aspect-[16/10]">
            <img src={IMG_APPROACH} alt="Luxury interior" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div {...fade(0.2)} className="md:col-span-5 flex flex-col justify-center">
            <span className="font-body text-[11px] tracking-[0.2em] text-muted-foreground uppercase block mb-6">
              [01] Design Philosophy
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-normal tracking-[0.03em] leading-[1.25] mb-6">
              Materials Shape the Experience of a Space
            </h2>
            <div className="w-10 h-px bg-secondary mb-6" />
            <p className="font-body text-sm text-foreground/75 leading-[1.9] mb-4">
              The surfaces you choose do more than finish a room — they define how it feels to live, work, and move through it. A slab's veining catches morning light differently than afternoon light. A mosaic tells a story at the scale of a hand. A glass panel dissolves the boundary between interior and exterior.
            </p>
            <p className="font-body text-sm text-foreground/75 leading-[1.9]">
              We believe that great design begins with great materials. When the foundation is extraordinary, everything built upon it becomes enduring.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── What We Curate ── */}
      <section className="bg-foreground text-primary-foreground py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <motion.div {...fade()} className="mb-14">
            <span className="font-body text-[11px] tracking-[0.2em] uppercase opacity-40 block mb-4">
              [02] What We Curate
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-normal tracking-[0.04em] max-w-xl leading-[1.2]">
              A Complete Language of Surface
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 border-t border-white/10">
            {CURATED_ITEMS.map((item, i) => (
              <motion.div
                key={item.label}
                {...fade(i * 0.07)}
                className="border-b border-r border-white/10 p-8 last:border-r-0"
              >
                <p className="font-body text-[10px] tracking-[0.2em] uppercase opacity-40 mb-3">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="font-heading text-xl font-light tracking-[0.03em] mb-3">
                  {item.label}
                </h3>
                <p className="font-body text-[12px] text-white/50 leading-[1.8]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Approach ── */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          <motion.div {...fade(0.1)} className="md:col-span-5 md:order-1 flex flex-col justify-center">
            <span className="font-body text-[11px] tracking-[0.2em] text-muted-foreground uppercase block mb-6">
              [03] Our Approach
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-normal tracking-[0.03em] leading-[1.25] mb-6">
              Curated with Intention,<br />Selected for Excellence
            </h2>
            <div className="w-10 h-px bg-secondary mb-6" />
            <p className="font-body text-sm text-foreground/75 leading-[1.9] mb-4">
              Every material in our showroom passes through a rigorous curation process — one that considers beauty, durability, origin, and architectural intent. We represent only the finest Italian manufacturers and global ateliers whose commitment to craft mirrors our own.
            </p>
            <p className="font-body text-sm text-foreground/75 leading-[1.9]">
              Our role is not simply to supply surfaces. We collaborate with architects, designers, and developers to find materials that define a space — materials that carry meaning, invite touch, and endure beautifully over time.
            </p>
          </motion.div>
          <motion.div {...fade()} className="md:col-span-7 md:order-2 relative overflow-hidden aspect-[16/10]">
            <img src={IMG_PHILOSOPHY} alt="Luxury design philosophy" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* ── Experience the Collection ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG_COLLECTION} alt="Experience the collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-36">
          <motion.div {...fade()} className="max-w-2xl">
            <span className="font-body text-[11px] tracking-[0.2em] uppercase text-white/40 block mb-6">
              [04] Experience the Collection
            </span>
            <h2 className="font-heading text-4xl md:text-6xl font-light text-white tracking-[0.04em] leading-[1.1] mb-8">
              Explore Materials
              <br />
              Designed to Endure
            </h2>
            <p className="font-body text-sm text-white/80 leading-[1.9] max-w-lg mb-10">
              Our showroom is an invitation — to architects, interior designers, developers, and homeowners who understand that the right material transforms a project. Discover our full collection and explore the design possibilities in person.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-4 font-body text-[12px] tracking-[0.15em] uppercase bg-white text-foreground px-10 py-5 hover:bg-secondary transition-all duration-300"
            >
              <span>Schedule a Private Consultation</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
