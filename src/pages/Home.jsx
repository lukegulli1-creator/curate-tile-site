import HeroSection from '../components/home/HeroSection';
import CategoryGateway from '../components/home/CategoryGateway';
import FeaturedProjects from '../components/home/FeaturedProjects';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SICIS_IMG = '/images/site/4ba6b2ccf_generated_d4020b39.jpg';
const SLAB_IMG = '/images/site/fc8034126_generated_b1737cb9.jpg';
const GLASS_IMG = '/images/site/469dee443_generated_3490a31a.jpg';
const FURNISH_IMG = '/images/site/948235a1f_generated_91068c8d.jpg';
const PROJECT_IMG = '/images/site/170a027d3_generated_efcc883a.jpg';

const categories = [
  {
    title: 'Sicis Designs',
    subtitle: 'The art of micro-mosaic — handcrafted Italian glass tesserae for extraordinary walls, floors, and bespoke installations.',
    image: SICIS_IMG,
    link: '/products?category=Glass+%26+Marble+Mosaic',
  },
  {
    title: 'Curated Tile & Slabs',
    subtitle: 'Book-matched porcelain and large-format slabs with the veining and depth of natural stone — engineered for permanence.',
    image: SLAB_IMG,
    link: '/products?category=Slabs',
  },
  {
    title: 'Aalto Custom Inlays',
    subtitle: 'Precision-cut waterjet inlays that transform floors and walls into works of geometric and organic artistry.',
    image: GLASS_IMG,
    link: '/products?category=Custom+Borders+%26+Medallions',
  },
  {
    title: 'Custom Furnishings & Lighting',
    subtitle: 'Sculptural furniture and lighting conceived by Italian masters — each piece a dialogue between material and form.',
    image: FURNISH_IMG,
    link: '/products?category=Custom+Furnishing+%26+Lighting',
  },
  {
    title: 'Exterior Applications',
    subtitle: 'Weather-resistant porcelain and architectural cladding engineered for facades, terraces, and landscape features.',
    image: PROJECT_IMG,
    link: '/products?category=Porcelain+Tile',
  },
  {
    title: 'Residential & Commercial Solutions',
    subtitle: 'Tailored material palettes for private residences, hospitality, corporate environments, and mixed-use developments.',
    image: SICIS_IMG,
    link: '/gallery',
  },
];

export default function Home() {
  return (
    <div>
      <HeroSection />

      <div className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="font-heading text-2xl md:text-3xl font-normal leading-[1.5] tracking-[0.02em] text-foreground">
              A curated sanctuary of Italian porcelain, glass, and stone —
              where every surface tells a story of craft, precision, and timeless beauty.
            </p>
          </motion.div>
        </div>

        {categories.map((cat, i) => (
          <CategoryGateway
            key={i}
            index={i}
            title={cat.title}
            subtitle={cat.subtitle}
            image={cat.image}
            link={cat.link}
          />
        ))}
      </div>

      <FeaturedProjects />

      <section className="py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-normal tracking-[0.04em] mb-6">
              Experience the Collection
            </h2>
            <p className="font-body text-sm text-foreground/70 max-w-md mx-auto mb-10">
              Visit our showroom for a private viewing of our curated selection
              of Italian surfaces and architectural materials.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 font-body text-[12px] tracking-[0.15em] uppercase border border-foreground px-8 py-4 hover:bg-foreground hover:text-background transition-all duration-300"
            >
              <span>Request a Private Viewing</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
