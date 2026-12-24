import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HERO_IMAGE = '/images/site/a7892e48a_FlorimCloudyWhiteGlossyCaramelGlossy.webp';

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50 z-10" />
        <img src={HERO_IMAGE} alt="Luxury Italian porcelain interior" className="w-full h-full object-cover" />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col justify-end pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="font-heading text-white font-light tracking-[0.06em] leading-[1.1] max-w-3xl text-5xl md:text-6xl">
            Curated with Intention,
            <br />
            Refined by Design
          </h1>
          <div className="mt-6 flex items-center gap-4">
            <div className="w-12 h-px bg-white/40" />
            <p className="font-body text-white/70 text-[13px] tracking-[0.15em] uppercase">
              Exceptional collection of fine tiles from Italy {'&'} around the world.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-white/50 animate-bounce" size={24} />
        </motion.div>
      </div>
    </section>
  );
}
