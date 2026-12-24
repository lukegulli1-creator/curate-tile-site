import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { EVENTS } from './eventsData';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.85, ease: [0.25, 0.1, 0.25, 1] },
});

export default function Showcase() {
  return (
    <div className="min-h-screen bg-background pt-20 md:pt-24">

      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="py-14 md:py-20 border-b border-secondary/50"
        >
          <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-4">
            Insights & Events
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-normal tracking-[0.04em] leading-[1.08] max-w-3xl">
            Moments That
            <br />
            Define the Collection
          </h1>
        </motion.div>
      </div>

      {/* Editorial Collage */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        {EVENTS.length === 0 ? (
          <motion.div {...fade()} className="py-24 text-center border border-secondary/40">
            <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-4">
              Coming Soon
            </span>
            <p className="font-heading text-2xl md:text-3xl font-light text-foreground/60 tracking-[0.04em]">
              Showroom moments and installations will be featured here
            </p>
          </motion.div>
        ) : (
        <>

        {/* Feature event — full width editorial */}
        <motion.div {...fade()} className="mb-6">
          <Link to={`/insights/showcase/${EVENTS[0].id}`} className="block group relative overflow-hidden aspect-[16/7] cursor-pointer">
            <img
              src={EVENTS[0].image}
              alt={EVENTS[0].title}
              className="w-full h-full object-cover transition-transform [transition-duration:1400ms] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12">
              <span className="font-body text-[10px] tracking-[0.22em] uppercase text-white/50 block mb-3">
                {EVENTS[0].subtitle}
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-light text-white tracking-[0.04em] leading-[1.1] mb-4">
                {EVENTS[0].title}
              </h2>
              <p className="font-body text-sm text-white/70 leading-[1.8] max-w-xl">
                {EVENTS[0].description}
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Two-column row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {EVENTS.slice(1, 3).map((event, i) => (
            <motion.div key={event.id} {...fade(i * 0.12)}>
              <Link to={`/insights/showcase/${event.id}`} className="block group relative overflow-hidden aspect-[4/3] cursor-pointer">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <span className="font-body text-[10px] tracking-[0.2em] uppercase text-white/50 block mb-2">
                    {event.subtitle}
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl font-light text-white tracking-[0.03em] mb-2">
                    {event.title}
                  </h3>
                  <p className="font-body text-xs text-white/60 leading-[1.8] max-w-sm">
                    {event.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Three-column row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EVENTS.slice(3).map((event, i) => (
            <motion.div key={event.id} {...fade(i * 0.1)}>
              <Link to={`/insights/showcase/${event.id}`} className="block group relative overflow-hidden aspect-[3/4] cursor-pointer">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="font-body text-[10px] tracking-[0.2em] uppercase text-white/50 block mb-2">
                    {event.subtitle}
                  </span>
                  <h3 className="font-heading text-xl md:text-2xl font-light text-white tracking-[0.03em] mb-2">
                    {event.title}
                  </h3>
                  <p className="font-body text-xs text-white/60 leading-[1.8]">
                    {event.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        </>
        )}
      </div>
    </div>
  );
}
