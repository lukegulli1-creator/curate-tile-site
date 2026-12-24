import { useParams, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import Link, { stripDemo } from '@/lib/SmartLink';
import { EVENTS } from '@/pages/insights/eventsData';
import { TextHero, PageHero, ParallaxImg, Reveal, Marquee, NextUp, Eyebrow, EASE } from '@/components/demo/kit';

const TABS = [
  { label: 'Showcase', path: '/insights/showcase' },
  { label: 'Events', path: '/insights/events' },
  { label: 'Insights', path: '/insights/insights' },
];

function Tabs() {
  const here = stripDemo(useLocation().pathname);
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12">
      <div className="flex gap-2 border-b border-foreground/10 pb-4">
        {TABS.map((t) => {
          const on = here.startsWith(t.path);
          return (
            <Link key={t.path} to={t.path} className={`relative font-body text-[11px] tracking-[0.18em] uppercase px-5 py-2.5 rounded-full transition-colors ${on ? 'text-background' : 'text-foreground/60 hover:text-foreground'}`}>
              {on && <motion.span layoutId="ins-tab" className="absolute inset-0 rounded-full bg-foreground" transition={{ duration: 0.5, ease: EASE }} />}
              <span className="relative">{t.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function EventCard({ e, className = '', aspect, big = false, delay = 0 }) {
  return (
    <Reveal delay={delay} className={className}>
      <Link to={`/insights/showcase/${e.id}`} className="group block">
        <div className={`relative overflow-hidden ${aspect}`}>
          <ParallaxImg src={e.image} alt={e.title} amount={8} className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <span className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/40 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-white/60 mb-3">{e.subtitle}</p>
            <h3 className={`font-heading text-white font-light leading-[1.02] ${big ? 'text-4xl md:text-7xl' : 'text-3xl md:text-4xl'}`}>{e.title}</h3>
            {big && <p className="font-body text-sm text-white/70 max-w-xl mt-5 leading-relaxed">{e.description}</p>}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function DemoShowcase() {
  if (EVENTS.length === 0) {
    return (
      <ComingSoon
        eyebrow="Insights & Events"
        lines={['Moments that', <>define the <em className="italic">collection.</em></>]}
        words={['Showroom moments', 'Installations', 'Design collaborations', 'Behind the scenes']}
        note="Showroom moments and installations will be featured here."
      />
    );
  }
  const [first, ...rest] = EVENTS;
  return (
    <div className="bg-background">
      <TextHero eyebrow="Insights & Events" lines={['Moments that', <>define the <em className="italic">collection.</em></>]} />
      <Tabs />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-14 md:py-20 space-y-6 md:space-y-8">
        <EventCard e={first} big aspect="aspect-[4/5] md:aspect-[21/9]" />
        <div className="grid md:grid-cols-12 gap-6 md:gap-8">
          {rest.map((e, i) => (
            <EventCard
              key={e.id}
              e={e}
              delay={(i % 2) * 0.1}
              className={i % 4 === 0 ? 'md:col-span-7' : i % 4 === 1 ? 'md:col-span-5 md:mt-24' : i % 4 === 2 ? 'md:col-span-5' : 'md:col-span-7 md:-mt-24'}
              aspect={i % 4 === 0 || i % 4 === 3 ? 'aspect-[4/3]' : 'aspect-[4/5]'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function DemoShowcaseDetail() {
  const { id } = useParams();
  const i = EVENTS.findIndex((e) => e.id === id);
  if (i < 0) return <Navigate to="/demo/insights/showcase" replace />;
  const e = EVENTS[i];
  const next = EVENTS[(i + 1) % EVENTS.length];
  return (
    <div className="bg-background">
      <PageHero image={e.image} eyebrow={e.subtitle} lines={[e.title]} height="h-[80vh]" />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-3 space-y-8">
          <Link to="/insights/showcase" className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.18em] uppercase text-muted-foreground hover:text-foreground"><ArrowLeft size={13} /> Showcase</Link>
          <div>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Date</p>
            <p className="font-heading text-2xl font-light">{e.date}</p>
          </div>
          <div>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Location</p>
            <p className="font-heading text-2xl font-light">{e.location}</p>
          </div>
        </div>
        <Reveal className="md:col-span-9">
          <p className="font-heading font-light text-3xl md:text-5xl leading-[1.2]">{e.description}</p>
        </Reveal>
      </div>
      {e.additionalImages?.length > 0 && (
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pb-24 grid md:grid-cols-3 gap-4">
          {e.additionalImages.map((src, k) => (
            <Reveal key={k} delay={k * 0.1} className={k === 0 ? 'md:col-span-2' : ''}>
              <ParallaxImg src={src} alt={`${e.title} ${k + 1}`} className="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
      )}
      <NextUp eyebrow="Next moment" label={next.title} to={`/insights/showcase/${next.id}`} image={next.image} />
    </div>
  );
}

function ComingSoon({ eyebrow, lines, words, note }) {
  return (
    <div className="bg-background">
      <TextHero eyebrow={eyebrow} lines={lines} />
      <Tabs />
      <section className="relative my-16 md:my-24 overflow-hidden bg-foreground text-background">
        <ParallaxImg src="/images/client/new/072-focal-walls-toil-symphonie.jpg" alt="" amount={12} className="absolute inset-0 opacity-25" />
        <div className="relative py-24 md:py-36">
          <Marquee items={words} className="text-background/90" speed={45} />
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <Eyebrow light>Coming Soon</Eyebrow>
              <p className="font-heading font-light text-3xl md:text-5xl mt-5 max-w-xl leading-[1.15]">{note}</p>
            </div>
            <Link to="/contact" className="self-start inline-flex items-center gap-3 font-body text-[12px] tracking-[0.18em] uppercase border border-background/50 px-8 py-4 hover:bg-background hover:text-foreground transition-all duration-300">
              Ask to be notified <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export const DemoEvents = () => (
  <ComingSoon eyebrow="Insights & Events" lines={['Upcoming', <em key="e" className="italic">events.</em>]} words={['Showroom evenings', 'Product launches', 'Designer previews', 'Private viewings']} note="New events will be announced here." />
);
export const DemoArticles = () => (
  <ComingSoon eyebrow="Insights & Events" lines={['Perspectives on', <>material <em className="italic">& design.</em></>]} words={['Material stories', 'Design trends', 'Behind the craft', 'Project spotlights']} note="Articles and perspectives will be published here." />
);
