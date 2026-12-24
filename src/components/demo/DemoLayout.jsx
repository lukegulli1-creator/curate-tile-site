import { Outlet } from 'react-router-dom';
import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Link from '@/lib/SmartLink';

// Layout for the hidden /demo preview: same navbar, plus a giant wordmark band
// over the usual footer and a small "Demo preview" tag.

/** "CURATE TILE" sized to fill exactly the content width — never cut off. */
function FitWordmark() {
  const box = useRef(null);
  const text = useRef(null);
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !text.current) return;
      text.current.style.fontSize = '100px';
      const w = text.current.getBoundingClientRect().width;
      setSize((box.current.clientWidth / w) * 100);
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12">
      <div ref={box} className="w-full overflow-hidden pb-2 md:pb-4">
        <motion.span
          ref={text}
          initial={{ y: '40%', opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={size ? { fontSize: `${size}px` } : { fontSize: '100px', visibility: 'hidden' }}
          className="inline-block font-heading font-light uppercase whitespace-nowrap leading-[1.05] tracking-[0.02em] text-background/[0.09] select-none"
          aria-hidden="true"
        >
          Curate Tile
        </motion.span>
      </div>
    </div>
  );
}

function Wordmark() {
  return (
    <div className="bg-foreground text-background overflow-hidden pt-24 md:pt-32 border-b border-background/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
        <p className="font-heading font-light text-3xl md:text-5xl leading-[1.1] max-w-xl">
          Let's <span className="uppercase tracking-[0.12em] text-[#c9b291]">curate</span> something{' '}
          <em className="italic">extraordinary.</em>
        </p>
        <Link
          to="/contact"
          className="self-start md:self-auto inline-flex items-center gap-3 font-body text-[12px] tracking-[0.18em] uppercase bg-background text-foreground px-8 py-4 hover:bg-[#c9b291] transition-colors duration-300"
        >
          Start a project
        </Link>
      </div>
      <FitWordmark />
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
      <div className="fixed bottom-4 left-4 z-[35] font-body text-[10px] tracking-[0.2em] uppercase bg-foreground/85 text-background px-3 py-1.5 rounded-full backdrop-blur pointer-events-none">
        Demo preview
      </div>
    </div>
  );
}
