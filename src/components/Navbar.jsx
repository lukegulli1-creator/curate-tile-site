import { useState, useEffect, useRef } from 'react';
import ProductsMegaMenu from './ProductsMegaMenu';
import GalleryMegaMenu from './GalleryMegaMenu';

const LOGO_MARK = '/images/site/logo-cf-dark.png';
import InsightsEventsMegaMenu from './InsightsEventsMegaMenu';
import { useLocation } from 'react-router-dom';
import Link, { stripDemo } from '@/lib/SmartLink';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS_LINKS, GALLERY_LINKS } from '@/lib/siteNav';

const INSIGHTS_LINKS = [
  { label: 'Showcase', path: '/insights/showcase' },
  { label: 'Events', path: '/insights/events' },
  { label: 'Insights', path: '/insights/insights' },
];

const navLinks = [
  { label: 'Products', path: '/products' },
  { label: 'Galleria', path: '/gallery' },
  { label: 'Insights & Events', path: '/insights/showcase' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

function MobileSubMenu({ links, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      className="overflow-hidden"
      style={{ background: '#EDEAE3', borderRadius: '1rem', marginTop: '0.5rem' }}
    >
      <div className="py-4 px-6">
        {links.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className="block font-heading text-[1.3rem] font-light leading-none text-foreground transition-opacity duration-200 hover:opacity-60"
            style={{ marginBottom: '1rem' }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </motion.div>
  );
}

function MobileMenu({ onClose }) {
  const [openSection, setOpenSection] = useState(null);
  const toggle = (label) => setOpenSection((prev) => (prev === label ? null : label));
  const expandable = ['Products', 'Galleria', 'Insights & Events'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 bg-background overflow-y-auto"
    >
      <div className="flex flex-col px-8 pt-28 pb-16">
        {navLinks.map((link, i) => {
          const isExpandable = expandable.includes(link.label);
          const isOpen = openSection === link.label;

          return (
            <motion.div
              key={link.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              {isExpandable ? (
                <div>
                  <button
                    onClick={() => toggle(link.label)}
                    className="w-full flex items-center gap-3 font-heading text-[2.5rem] leading-none font-light text-foreground py-4 border-b border-foreground/10"
                  >
                    <span className="flex-1 text-left">{link.label}</span>
                    <motion.span className="flex-shrink-0" animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.22 }}>
                      <ChevronDown size={20} strokeWidth={1.2} />
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <MobileSubMenu
                        links={
                          link.label === 'Products' ? PRODUCTS_LINKS :
                          link.label === 'Galleria' ? GALLERY_LINKS :
                          INSIGHTS_LINKS
                        }
                        onClose={onClose}
                      />
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to={link.path}
                  onClick={onClose}
                  className="block font-heading text-[2.5rem] leading-none font-light text-foreground py-4 border-b border-foreground/10"
                >
                  {link.label}
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimer = useRef(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const galleryTimer = useRef(null);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const insightsTimer = useRef(null);

  const openMega = () => { clearTimeout(megaTimer.current); setMegaOpen(true); };
  const closeMega = () => { megaTimer.current = setTimeout(() => setMegaOpen(false), 120); };
  const openGallery = () => { clearTimeout(galleryTimer.current); setGalleryOpen(true); };
  const closeGallery = () => { galleryTimer.current = setTimeout(() => setGalleryOpen(false), 120); };
  const openInsights = () => { clearTimeout(insightsTimer.current); setInsightsOpen(true); };
  const closeInsights = () => { insightsTimer.current = setTimeout(() => setInsightsOpen(false), 120); };

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const pathname = stripDemo(location.pathname);
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
    setGalleryOpen(false);
    setInsightsOpen(false);
  }, [location]);

  const showBg = scrolled || !isHome;

  const linkClass = (active) =>
    `font-body text-[13px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${
      active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
    }`;

  const dropdown = (link, open, onEnter, onLeave, Menu, active) => (
    <div key={link.path} className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <Link to={link.path} className={linkClass(active)}>
        {link.label}
      </Link>
      <div onMouseEnter={onEnter} onMouseLeave={onLeave}>
        <Menu visible={open} />
      </div>
    </div>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 rounded-[59px] ${
          showBg ? 'bg-background border-b border-secondary/40 shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-20 md:h-[120px]">
          <Link to="/" className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="block w-8 h-9 md:w-10 md:h-[2.85rem] bg-current"
              style={{
                WebkitMask: `url(${LOGO_MARK}) center / contain no-repeat`,
                mask: `url(${LOGO_MARK}) center / contain no-repeat`,
              }}
            />
            <span className="font-heading text-xl md:text-2xl tracking-[0.15em] uppercase font-bold">
              Curate Tile
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              if (link.label === 'Products')
                return dropdown(link, megaOpen, openMega, closeMega, ProductsMegaMenu, pathname === link.path);
              if (link.label === 'Galleria')
                return dropdown(link, galleryOpen, openGallery, closeGallery, GalleryMegaMenu, pathname.startsWith('/gallery'));
              if (link.label === 'Insights & Events')
                return dropdown(link, insightsOpen, openInsights, closeInsights, InsightsEventsMegaMenu, pathname.startsWith('/insights'));
              return (
                <Link key={link.path} to={link.path} className={linkClass(pathname === link.path)}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Toggle menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
