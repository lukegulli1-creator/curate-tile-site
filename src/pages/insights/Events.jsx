import { motion } from 'framer-motion';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
});

// Add upcoming events here as objects in this array
const UPCOMING_EVENTS = [];

export default function Events() {
  return (
    <div className="min-h-screen bg-background pt-20 md:pt-24">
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
            Upcoming Events
          </h1>
        </motion.div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        {UPCOMING_EVENTS.length === 0 ? (
          <motion.div {...fade()} className="py-24 text-center border border-secondary/40">
            <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-4">
              Coming Soon
            </span>
            <p className="font-heading text-2xl md:text-3xl font-light text-foreground/60 tracking-[0.04em]">
              New events will be announced here
            </p>
          </motion.div>
        ) : (
          <div className="divide-y divide-secondary/40">
            {UPCOMING_EVENTS.map((event, i) => (
              <motion.div key={event.title} {...fade(i * 0.08)} className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-3">
                  <span className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase">{event.date}</span>
                  <p className="font-body text-xs text-muted-foreground mt-1">{event.location}</p>
                </div>
                <div className="md:col-span-7">
                  <h3 className="font-heading text-2xl md:text-3xl font-normal tracking-[0.03em] mb-3">{event.title}</h3>
                  <p className="font-body text-sm text-foreground/70 leading-[1.9]">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
