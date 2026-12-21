import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GALLERY_LINKS } from '@/lib/siteNav';
import * as G from '@/data/galleries';

// Cover photo + count for each Galleria page
const SOURCES = {
  '/gallery/kitchens': G.KITCHENS,
  '/gallery/bathrooms': G.BATHROOMS,
  '/gallery/bedrooms': G.BEDROOMS,
  '/gallery/living-spaces': G.LIVING,
  '/gallery/statement-walls': G.STATEMENT_WALLS,
  '/gallery/outdoor-spaces': G.OUTDOOR,
  '/gallery/pool-applications': G.POOLS,
  '/gallery/commercial-spaces': G.COMMERCIAL,
};

export default function Gallery() {
  const rooms = GALLERY_LINKS.map((l) => ({ ...l, images: SOURCES[l.path] || [] }));

  return (
    <div className="pt-20 md:pt-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-12 md:py-16"
        >
          <span className="font-body text-[11px] tracking-[0.2em] text-muted-foreground uppercase block mb-3">
            Galleria
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-normal tracking-[0.04em]">
            Spaces We Have Shaped
          </h1>
          <p className="font-body text-sm text-foreground/70 mt-4 max-w-lg">
            Residential and commercial installations showcasing the transformative
            power of fine tile and architectural surfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pb-16 md:pb-24">
          {rooms.map((room, i) => (
            <motion.div
              key={room.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.7 }}
              className={i === 0 ? 'md:col-span-2' : ''}
            >
              <Link to={room.path} className="group block">
                <div className={`relative overflow-hidden bg-muted ${i === 0 ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[4/3]'}`}>
                  {room.images[0] ? (
                    <img
                      src={room.images[0].src}
                      alt={room.label}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-heading text-xl font-light text-muted-foreground">Coming soon</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between">
                    <div>
                      <h2 className="font-heading text-2xl md:text-4xl font-light text-white tracking-[0.03em]">
                        {room.label}
                      </h2>
                      {room.images.length > 0 && (
                        <p className="font-body text-[11px] tracking-[0.15em] uppercase text-white/70 mt-1">
                          {room.images.length} {room.images.length === 1 ? 'photo' : 'photos'}
                        </p>
                      )}
                    </div>
                    <ArrowRight size={18} className="text-white/80 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
