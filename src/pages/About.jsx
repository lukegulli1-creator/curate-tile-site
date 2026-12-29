import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { img } from '@/lib/img';

const IMG_APPROACH   = img('286291962_generated_image.jpg');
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

    </div>
  );
}
