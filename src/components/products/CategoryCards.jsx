import { motion } from 'framer-motion';
import { PRODUCT_CATEGORIES } from '@/lib/siteNav';

const CATEGORY_DATA = PRODUCT_CATEGORIES.map((c) => ({ key: c.cat, label: c.card, sub: c.sub, image: c.image }));

export default function CategoryCards({ activeCategory, onSelect }) {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10 md:py-14">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase mb-8"
      >
        Browse by Category
      </motion.p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {CATEGORY_DATA.map((cat, i) => {
          const isActive = activeCategory === cat.key;
          return (
            <motion.button
              key={cat.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              onClick={() => onSelect(isActive ? 'All' : cat.key)}
              className="group relative overflow-hidden aspect-[3/4] md:aspect-[16/9] text-left"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  isActive ? 'scale-105' : ''
                }`}
              />
              <div className={`absolute inset-0 transition-colors duration-500 ${
                isActive ? 'bg-black/50' : 'bg-black/30 group-hover:bg-black/45'
              }`} />
              {isActive && (
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-white" />
              )}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <p className="font-heading text-white text-base md:text-xl font-light leading-tight tracking-[0.02em]">
                  {cat.label}
                </p>
                <p className="font-body text-white/60 text-[10px] tracking-[0.12em] uppercase mt-1">
                  {cat.sub}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
