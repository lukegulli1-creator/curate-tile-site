import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

import { PRODUCTS_LINKS } from '@/lib/siteNav';

export default function ProductsMegaMenu({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute z-40 rounded-2xl overflow-hidden"
          style={{
            top: 'calc(100% + 14px)',
            left: '0',
            background: '#EDEAE3',
            minWidth: '320px',
            boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
          }}
        >
          <div className="py-5 px-8">
            {PRODUCTS_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block font-heading text-[1.45rem] font-light leading-none text-foreground transition-opacity duration-200 hover:opacity-60"
                style={{ marginBottom: '1.1rem' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
