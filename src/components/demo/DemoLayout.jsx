import { Outlet } from 'react-router-dom';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Link from '@/lib/SmartLink';

// Layout for the hidden /demo preview: same navbar, plus a giant wordmark band
// over the usual footer and a small "Demo preview" tag.
function Wordmark() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['-12%', '0%']);
  return (
    <div ref={ref} className="bg-foreground text-background overflow-hidden pt-24 md:pt-32 border-b border-background/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
        <p className="font-heading font-light text-3xl md:text-5xl leading-[1.1] max-w-xl">
          Let's create something <em className="italic text-[#c9b291]">extraordinary.</em>
        </p>
        <Link
          to="/contact"
          className="self-start md:self-auto inline-flex items-center gap-3 font-body text-[12px] tracking-[0.18em] uppercase bg-background text-foreground px-8 py-4 hover:bg-[#c9b291] transition-colors duration-300"
        >
          Start a project
        </Link>
      </div>
      <motion.p
        style={{ x }}
        className="font-heading font-light uppercase whitespace-nowrap leading-[0.8] tracking-[0.02em] text-[22vw] text-background/[0.08] select-none"
      >
        Curate Tile
      </motion.p>
    </div>
  );
}

export default function DemoLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Wordmark />
      <Footer />
      <div className="fixed bottom-4 left-4 z-50 font-body text-[10px] tracking-[0.2em] uppercase bg-foreground/85 text-background px-3 py-1.5 rounded-full backdrop-blur pointer-events-none">
        Demo preview
      </div>
    </div>
  );
}
