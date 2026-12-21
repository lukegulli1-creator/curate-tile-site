import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProductDetail from './ProductDetail';

export default function ProductCard({ product, index }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: (index % 6) * 0.07, duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
        className="group cursor-pointer"
        onClick={() => setShowDetail(true)}
      >
        <div className="relative overflow-hidden aspect-[3/4] mb-5">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          <div className="absolute inset-0 flex items-end justify-between p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="bg-white/90 backdrop-blur-sm px-4 py-2.5">
              <span className="font-body text-[10px] tracking-[0.18em] uppercase text-foreground">View Details</span>
            </div>
            <div className="w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center">
              <ArrowUpRight size={16} className="text-foreground" />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <h3 className="font-heading text-xl md:text-2xl tracking-[0.02em] font-light leading-tight">{product.title}</h3>
          <p className="font-body text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {product.collection || product.category}
          </p>
          {product.dimensions && (
            <p className="font-body text-[11px] text-muted-foreground/70">{product.dimensions}</p>
          )}
        </div>
      </motion.div>

      {showDetail && <ProductDetail product={product} onClose={() => setShowDetail(false)} />}
    </>
  );
}
