import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryGateway({ index, title, subtitle, image, link }) {
  const num = String(index + 1).padStart(2, '0');
  const isEven = index % 2 === 0;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className={`relative ${isEven ? '' : 'bg-muted/30'}`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="border-t border-secondary/60 pt-4 mb-6 md:mb-8">
          <span className="font-body text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            [{num}]
          </span>
        </div>
      </div>

      <Link to={link} className="group block">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className={`${isEven ? 'md:col-span-7' : 'md:col-span-7 md:order-2'}`}>
              <div className="relative overflow-hidden aspect-[4/3] md:aspect-[16/10]">
                <motion.img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
            </div>

            <div className={`${isEven ? 'md:col-span-5 md:pl-8' : 'md:col-span-5 md:order-1 md:pr-8'}`}>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-normal tracking-[0.04em] leading-[1.15] mb-4">
                {title}
              </h2>
              <p className="font-body text-sm text-foreground/70 leading-relaxed max-w-sm mb-6">
                {subtitle}
              </p>
              <div className="flex items-center gap-3 font-body text-[12px] tracking-[0.15em] uppercase text-foreground group-hover:gap-5 transition-all duration-300">
                <span>Explore</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </Link>

      <div className="h-16 md:h-24" />
    </motion.section>
  );
}
