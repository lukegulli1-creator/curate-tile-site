import { GALLERY_SOURCES } from '@/data/galleries';
// Single source of truth for the Products categories and Galleria pages.
// `cat` is the value stored on products; `menu` is the dropdown label;
// `card` is the label on the "Browse by Category" cards.
const IMG = '/images/site/';

export const PRODUCT_CATEGORIES = [
  { cat: 'Slabs', menu: 'Slabs', card: 'Slabs', sub: 'Large-format & Book-matched', image: IMG + '375d0aca9_generated_image.jpg' },
  { cat: 'Porcelain Tile', menu: 'Porcelain Tile', card: 'Porcelain Tile', sub: 'Patterned & Textured', image: '/images/client/etech-f-fiocco-polished-installed-photo-for-image-carousel-1.jpg' },
  { cat: 'Ceramic', menu: 'Ceramic', card: 'Ceramic', sub: 'Glazed & Handcrafted', image: IMG + 'fc8034126_generated_b1737cb9.jpg' },
  { cat: 'Glass & Marble Mosaic', menu: 'Glass & Marble Mosaic', card: 'Glass & Marble Mosaic', sub: 'Artisan & Micro-mosaic', image: IMG + '7ead88811_generated_image.jpg' },
  { cat: 'Pavers', menu: 'Outdoor Pavers', card: 'Pavers', sub: 'Outdoor & Terrace', image: IMG + '170a027d3_generated_efcc883a.jpg' },
  { cat: 'Pool Applications', menu: 'Pool Tiles & Mosaic', card: 'Pool Applications', sub: 'Pool Tiles & Mosaic', image: '/images/client/pools.jpg' },
  { cat: 'Cladding', menu: 'Cladding', card: 'Cladding', sub: 'Interior & Exterior Walls', image: '/images/client/cladding.jpg' },
  { cat: 'Custom Borders & Medallions', menu: 'Custom Borders & Medallions', card: 'Custom Borders & Medallions', sub: 'Bespoke Inlays', image: IMG + '4ba6b2ccf_generated_d4020b39.jpg' },
  { cat: 'Custom Furnishing & Lighting', menu: 'Custom Furnishing & Lighting', card: 'Custom Furnishing & Lighting', sub: 'European Ateliers', image: IMG + '0d896e5b0_generated_image.jpg' },
];

export const ACTIVE_CATEGORY_KEYS = PRODUCT_CATEGORIES.map((c) => c.cat);

export const PRODUCTS_LINKS = PRODUCT_CATEGORIES.map((c) => ({
  label: c.menu,
  path: `/products?category=${encodeURIComponent(c.cat)}`,
}));

const ALL_GALLERY_LINKS = [
  { label: 'Kitchens', path: '/gallery/kitchens' },
  { label: 'Bathrooms', path: '/gallery/bathrooms' },
  { label: 'Bedrooms', path: '/gallery/bedrooms' },
  { label: 'Living Room & Furnishings', path: '/gallery/living-room' },
  { label: 'Statement Walls', path: '/gallery/statement-walls' },
  { label: 'Stairs', path: '/gallery/stairs' },
  { label: 'Outdoor Spaces', path: '/gallery/outdoor-spaces' },
  { label: 'Pool Applications', path: '/gallery/pool-applications' },
  { label: 'Commercial Spaces', path: '/gallery/commercial-spaces' },
  { label: 'Art', path: '/gallery/art' },
];

// A Galleria page appears in the menu once it has at least 3 photos.
export const GALLERY_LINKS = ALL_GALLERY_LINKS.filter((l) => (GALLERY_SOURCES[l.path] || []).length >= 3);
