import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EVENTS } from './eventsData';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.85, ease: [0.25, 0.1, 0.25, 1] },
});

export default function ShowcaseDetail() {
  const { id } = useParams();
  const event = EVENTS.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-background pt-40 flex items-center justify-center">
        <p className="font-heading text-2xl text-muted-foreground">Event not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 md:pt-24">

      {/* Back link */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-0">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link
            to="/insights/showcase"
            className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.18em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <ArrowLeft size={13} />
            Back to Showcase
          </Link>
        </motion.div>
      </div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        className="max-w-[1440px] mx-auto px-6 md:px-12 mt-8"
      >
        <div className="relative overflow-hidden aspect-[16/7]">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        </div>
      </motion.div>

      {/* Event Info */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14 md:py-20 border-b border-secondary/50">
          <motion.div {...fade(0.1)} className="md:col-span-3">
            <span className="font-body text-[10px] tracking-[0.22em] uppercase text-muted-foreground block mb-2">Date</span>
            <p className="font-heading text-lg font-light mb-6">{event.date}</p>
            <span className="font-body text-[10px] tracking-[0.22em] uppercase text-muted-foreground block mb-2">Location</span>
            <p className="font-heading text-lg font-light">{event.location}</p>
          </motion.div>

          <motion.div {...fade(0.2)} className="md:col-span-9">
            <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-4">
              Insights & Events — Showcase
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-normal tracking-[0.04em] leading-[1.08] mb-8">
              {event.title}
            </h1>
            <div className="w-10 h-px bg-secondary mb-8" />
            <p className="font-body text-sm text-foreground/75 leading-[1.95] max-w-2xl">
              {event.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Additional Images */}
      {event.additionalImages && event.additionalImages.length > 0 && (
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
          <motion.div {...fade()} className="mb-10">
            <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              From the Event
            </span>
          </motion.div>
          <div className={`grid gap-4 ${event.additionalImages.length === 1 ? 'grid-cols-1' : event.additionalImages.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
            {event.additionalImages.map((src, i) => (
              <motion.div key={i} {...fade(i * 0.1)} className="overflow-hidden aspect-[4/3]">
                <img
                  src={src}
                  alt={`${event.title} — image ${i + 1}`}
                  className="w-full h-full object-cover transition-transform [transition-duration:1200ms] ease-out hover:scale-[1.03]"
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
