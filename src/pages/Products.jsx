import { useSearchParams } from 'react-router-dom';
import Link from '@/lib/SmartLink';
import ProductCard from '../components/products/ProductCard';
import CategoryCards from '../components/products/CategoryCards';
import InspirationCarousel from '../components/products/InspirationCarousel';
import { PRODUCT_CATEGORIES, ACTIVE_CATEGORY_KEYS } from '@/lib/siteNav';
import { PRODUCTS, INSPIRATION } from '@/data/products';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';

  const setActiveCategory = (cat) => {
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  // Only products in the current category list are shown on the site.
  const visibleProducts = PRODUCTS.filter((p) => ACTIVE_CATEGORY_KEYS.includes(p.category));
  const products =
    activeCategory === 'All'
      ? visibleProducts
      : visibleProducts.filter((p) => p.category === activeCategory || (p.alsoIn || []).includes(activeCategory));
  // A product can show a different card photo in another category (e.g. its slab photo under Slabs).
  const shown = products.map((p) => (p.categoryImage?.[activeCategory] ? { ...p, image: p.categoryImage[activeCategory] } : p));

  // Slideshow: the hand-picked list in data/products.js (each slide opens its product).
  const slides = INSPIRATION.map((s) => {
    const p = visibleProducts.find((x) => x.id === s.product);
    return p && { ...p, slidePhoto: s.photo, slideFocus: s.focus };
  }).filter(Boolean);

  const activeLabel =
    PRODUCT_CATEGORIES.find((c) => c.cat === activeCategory)?.card || activeCategory;

  return (
    <div className="min-h-screen bg-background">
      {/* ── Get Inspired slideshow ── */}
      <InspirationCarousel slides={slides} />

      {/* ── Category Cards ── */}
      <CategoryCards activeCategory={activeCategory} onSelect={setActiveCategory} />

      {/* ── Active category label ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-6 flex items-center justify-between border-t border-secondary/50">
        <h2 className="font-heading text-2xl md:text-3xl font-light tracking-[0.04em]">
          {activeCategory === 'All' ? 'All Materials' : activeLabel}
        </h2>
        {activeCategory !== 'All' && (
          <button
            onClick={() => setActiveCategory('All')}
            className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-muted-foreground/40 pb-0.5"
          >
            View All
          </button>
        )}
      </div>

      {/* ── Product Grid ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-32">
        {products.length === 0 ? (
          <div className="py-40 text-center">
            <p className="font-heading text-2xl font-light text-muted-foreground mb-3">
              New arrivals coming soon
            </p>
            <p className="font-body text-sm text-muted-foreground">
              Our curators are sourcing the finest materials for this collection.
            </p>
            <Link
              to={`/contact?product=${encodeURIComponent(activeLabel)}`}
              className="inline-block mt-8 font-body text-[12px] tracking-[0.15em] uppercase border border-foreground px-8 py-4 hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Ask us about {activeLabel}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {shown.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
