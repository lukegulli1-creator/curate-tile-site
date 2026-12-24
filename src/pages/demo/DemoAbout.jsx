import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from '@/lib/SmartLink';
import { PageHero, ScrollWords, ParallaxImg, Reveal, Eyebrow, EASE, GOLD } from '@/components/demo/kit';

const CURATED = [
  { label: 'Porcelain Slabs', desc: 'Large-format surfaces of extraordinary scale and clarity.', img: '/images/client/new/111-living-room-calacatta.jpg' },
  { label: 'Porcelain Tile', desc: 'Refined patterns and textures for every architectural application.', img: '/images/client/new/110-living-rooms-great-room-toil-crema-polished.jpg' },
  { label: 'Glass Panels', desc: 'Luminous surfaces that transform light and space.', img: '/images/client/sicis/bath-p77.jpg' },
  { label: 'Glass Mosaics', desc: 'Artisan micro-mosaic compositions with unrivalled depth.', img: '/images/client/sicis/focal-p186.jpg' },
  { label: 'Custom Inlays', desc: 'Bespoke geometric and freeform inlay work for signature spaces.', img: '/images/client/sicis/floor-p43.jpg' },
  { label: 'Luxury Furnishings', desc: 'Curated furniture and lighting by leading European ateliers.', img: '/images/client/sicis/focal-p278.jpg' },
  { label: 'Architectural Surfaces', desc: 'Facades, cladding, and feature walls engineered to last generations.', img: '/images/client/new/072-focal-walls-toil-symphonie.jpg' },
];

function WhatWeCurate() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-foreground text-background py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal className="mb-14 md:mb-20">
          <Eyebrow light>What We Curate</Eyebrow>
          <h2 className="font-heading font-light text-5xl md:text-7xl leading-[1.02] mt-5 max-w-3xl">
            A complete language <em className="italic" style={{ color: GOLD }}>of surface.</em>
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <ul className="md:col-span-6 border-t border-background/15">
            {CURATED.map((c, i) => (
              <li key={c.label} className="border-b border-background/15" onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <div className="py-5 md:py-6 cursor-default">
                  <div className="flex items-baseline gap-6">
                    <span className="font-body text-[11px] tracking-[0.2em] text-background/40 w-6">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`font-heading text-3xl md:text-[2.6rem] leading-none transition-all duration-500 ${active === i ? 'italic translate-x-3' : 'text-background/35'}`}>
                      {c.label}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {active === i && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="font-body text-sm text-background/60 pl-12 overflow-hidden"
                      >
                        <span className="block pt-3">{c.desc}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            ))}
          </ul>
          <div className="md:col-span-6 md:sticky md:top-28">
            <div className="relative aspect-[4/5] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={active}
                  src={CURATED[active].img}
                  alt={CURATED[active].label}
                  initial={{ opacity: 0, scale: 1.12, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DemoAbout() {
  return (
    <div className="bg-background">
      <PageHero
        image="/images/client/new/069-focal-walls-living-rooms-patrimoine-brown-flame.jpg"
        eyebrow="About Curate Tile"
        lines={['Where exceptional', <>materials meet <em className="italic">vision.</em></>]}
      />

      {/* Philosophy statement */}
      <section className="py-28 md:py-44">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3"><Eyebrow>Design Philosophy</Eyebrow></div>
          <ScrollWords
            className="md:col-span-9 font-heading font-light text-[2rem] md:text-[3.3rem] leading-[1.15]"
            text="The surfaces you choose do more than finish a room. They define how it feels to live, work, and move through it."
          />
        </div>
      </section>

      {/* Split: image + story */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-28 md:pb-40">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <ParallaxImg src="/images/client/new/073-focal-wall-patrimoine-aqua.jpg" alt="Heritage Aqua focal wall" className="md:col-span-7 aspect-[4/5] md:aspect-[5/6]" />
          <div className="md:col-span-5">
            <Reveal>
              <h2 className="font-heading font-light text-4xl md:text-5xl leading-[1.1]">
                Materials shape the <em className="italic">experience</em> of a space.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="w-12 h-px my-8" style={{ background: GOLD }} />
              <p className="font-body text-sm text-foreground/75 leading-[1.9] mb-5">
                A slab's veining catches morning light differently than afternoon light. A mosaic tells a story at the scale of a hand. A glass panel dissolves the boundary between interior and exterior.
              </p>
              <p className="font-body text-sm text-foreground/75 leading-[1.9]">
                We believe that great design begins with great materials. When the foundation is extraordinary, everything built upon it becomes enduring.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <WhatWeCurate />

      {/* Invitation */}
      <section className="relative h-[90vh] min-h-[560px] overflow-hidden">
        <ParallaxImg src="/images/client/new/106-living-room-focal-walls-heritage-emerald.jpg" alt="" amount={15} className="absolute inset-0" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative h-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col justify-center">
          <Reveal className="max-w-2xl text-white">
            <Eyebrow light>Experience the Collection</Eyebrow>
            <h2 className="font-heading font-light text-5xl md:text-8xl leading-[1.02] mt-6">
              Explore materials <em className="italic">designed to endure.</em>
            </h2>
            <p className="font-body text-sm text-white/75 leading-[1.9] max-w-lg mt-8">
              Our showroom is an invitation — to architects, interior designers, developers, and homeowners who understand that the right material transforms a project.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-4 font-body text-[12px] tracking-[0.18em] uppercase bg-white text-foreground px-10 py-5 hover:bg-[#e3d3b8] transition-colors duration-300"
            >
              Schedule a Private Consultation <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
