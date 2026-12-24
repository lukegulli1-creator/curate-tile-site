// Shared building blocks for the /demo redesign: the same motion language as the homepage.
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from '@/lib/SmartLink';

export const EASE = [0.22, 1, 0.36, 1];
export const GOLD = '#c9b291';

/** Fade-and-rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, duration: 0.9, ease: EASE }}
      className={className}
    >
      {children}
    </M>
  );
}

/** Small uppercase label with a hairline, used above every heading. */
export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-4 font-body text-[11px] tracking-[0.3em] uppercase ${light ? 'text-white/60' : 'text-muted-foreground'} ${className}`}>
      <span className={`w-8 h-px ${light ? 'bg-white/40' : 'bg-foreground/30'}`} />
      {children}
    </span>
  );
}

/** Headline whose lines slide up from behind a mask on load. */
export function MaskTitle({ lines, className = '', delay = 0.2 }) {
  return (
    <h1 className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: delay + i * 0.12, duration: 1.1, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/** Words light up one by one as the paragraph scrolls through the screen. */
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {children}
    </motion.span>
  );
}

/** Image that drifts slower than the page (parallax). Parent must set the size. */
export function ParallaxImg({ src, alt = '', amount = 12, className = '', imgClassName = '', style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`${/(^|\s)absolute(\s|$)/.test(className) ? '' : 'relative '}overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, top: `-${amount}%`, height: `${100 + amount * 2}%`, ...style }}
        className={`absolute inset-x-0 w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/** Full-screen photo header with a masked title — the opening frame of each page. */
export function PageHero({ image, eyebrow, lines, intro, height = 'h-[88vh]', focus = '50% 50%' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className={`relative ${height} min-h-[560px] overflow-hidden bg-foreground`}>
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.img
          src={image}
          alt=""
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          style={{ objectPosition: focus }}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/65" />
      <motion.div style={{ opacity: fade }} className="relative h-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col justify-end pb-16 md:pb-24">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 1 }}>
          <Eyebrow light>{eyebrow}</Eyebrow>
        </motion.div>
        <MaskTitle
          lines={lines}
          className="font-heading text-white font-light text-[3.2rem] md:text-[6.5rem] leading-[0.98] tracking-[0.005em] mt-6"
        />
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, ease: EASE }}
            className="font-body text-[14px] text-white/75 leading-relaxed max-w-md mt-8"
          >
            {intro}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}

/** Light (no photo) page header for pages where the content is the star. */
export function TextHero({ eyebrow, lines, intro, aside }) {
  return (
    <section className="pt-36 md:pt-44 pb-14 md:pb-20 max-w-[1440px] mx-auto px-6 md:px-12">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </motion.div>
      <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <MaskTitle lines={lines} className="font-heading font-light text-[3.2rem] md:text-[6.5rem] leading-[0.98] tracking-[0.005em]" />
        {aside}
      </div>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: EASE }}
          className="font-body text-[14px] text-foreground/70 leading-relaxed max-w-lg mt-8"
        >
          {intro}
        </motion.p>
      )}
    </section>
  );
}

/** Big closing link to the next thing — keeps people moving through the site. */
export function NextUp({ eyebrow = 'Next', label, to, image }) {
  return (
    <Link to={to} className="group relative block overflow-hidden bg-foreground text-background">
      {image && (
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 transition-all duration-[1400ms] ease-out group-hover:opacity-50 group-hover:scale-105" />
      )}
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-36 flex items-end justify-between gap-8">
        <div>
          <span className="font-body text-[11px] tracking-[0.3em] uppercase text-background/60">{eyebrow}</span>
          <p className="font-heading font-light text-5xl md:text-8xl leading-none mt-5 transition-transform duration-700 group-hover:translate-x-4">
            {label}
          </p>
        </div>
        <span className="shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-full border border-background/40 flex items-center justify-center transition-all duration-500 group-hover:bg-background group-hover:text-foreground group-hover:-rotate-45">
          <ArrowRight size={26} />
        </span>
      </div>
    </Link>
  );
}

/** Endless scrolling strip of words (used as section dividers). */
export function Marquee({ items, className = '', speed = 40 }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <style>{`@keyframes ct-mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <div className="inline-flex w-max" style={{ animation: `ct-mq ${speed}s linear infinite` }}>
        {row.map((t, i) => (
          <span key={i} className="font-heading italic font-light text-4xl md:text-6xl px-8 flex items-center gap-16">
            {t}
            <span className="w-2 h-2 rounded-full" style={{ background: GOLD }} />
          </span>
        ))}
      </div>
    </div>
  );
}
