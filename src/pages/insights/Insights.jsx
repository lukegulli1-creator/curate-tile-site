import { motion } from 'framer-motion';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
});

// Add articles/insights here as objects in this array
const ARTICLES = [];

export default function Insights() {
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
            Perspectives on
            <br />
            Material & Design
          </h1>
        </motion.div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        {ARTICLES.length === 0 ? (
          <motion.div {...fade()} className="py-24 text-center border border-secondary/40">
            <span className="font-body text-[11px] tracking-[0.22em] text-muted-foreground uppercase block mb-4">
              Coming Soon
            </span>
            <p className="font-heading text-2xl md:text-3xl font-light text-foreground/60 tracking-[0.04em]">
              Articles and perspectives will be published here
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ARTICLES.map((article, i) => (
              <motion.div key={article.title} {...fade(i * 0.08)} className="group cursor-pointer">
                <div className="overflow-hidden aspect-[4/3] mb-5">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.04]" />
                </div>
                <span className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground block mb-2">{article.category}</span>
                <h3 className="font-heading text-xl md:text-2xl font-normal tracking-[0.03em] mb-3 leading-[1.3]">{article.title}</h3>
                <p className="font-body text-sm text-foreground/70 leading-[1.9]">{article.excerpt}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
