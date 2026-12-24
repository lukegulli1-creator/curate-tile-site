import Link from '@/lib/SmartLink';
import { Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { CONTACT } from '@/lib/contact';

const SOCIALS = [
  { label: 'Instagram', href: CONTACT.socials.instagram, icon: Instagram },
  { label: 'Facebook', href: CONTACT.socials.facebook, icon: Facebook },
  {
    label: 'Pinterest',
    href: CONTACT.socials.pinterest,
    icon: null,
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.853 0 1.267.64 1.267 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.772 0 3.137-1.868 3.137-4.561 0-2.386-1.716-4.054-4.163-4.054-2.836 0-4.499 2.126-4.499 4.326 0 .856.33 1.774.741 2.276a.3.3 0 0 1 .069.286c-.076.315-.245.995-.278 1.134-.045.183-.149.222-.344.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.220-5.190 6.220-1.013 0-1.967-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.290 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
      </svg>
    ),
  },
  { label: 'LinkedIn', href: CONTACT.socials.linkedin, icon: Linkedin },
  {
    label: 'Houzz',
    href: CONTACT.socials.houzz,
    icon: null,
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M 11.824219 0 L 11.824219 8.554688 L 4 12.763672 L 4 24 L 11.824219 24 L 11.824219 17.09375 L 15.566406 17.09375 L 15.566406 24 L 20 24 L 20 10.394531 Z"/>
      </svg>
    ),
  },
  { label: 'YouTube', href: CONTACT.socials.youtube, icon: Youtube },
];

const ACTIVE_SOCIALS = SOCIALS.filter((s) => s.href);

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <h3 className="font-heading text-2xl md:text-3xl tracking-[0.1em] uppercase font-semibold mb-6">
              Curate Tile
            </h3>
            <p className="font-body text-sm leading-relaxed opacity-80 max-w-xs">
              Italian porcelain, glass mosaics, and architectural surfaces — curated for
              the world's most discerning interiors.
            </p>
          </div>

          <div>
            <h4 className="font-body text-[11px] tracking-[0.2em] uppercase opacity-40 mb-6">
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              {['Home', 'Products', 'Galleria', 'About', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : item === 'Galleria' ? '/gallery' : `/${item.toLowerCase()}`}
                  className="font-body text-sm opacity-85 hover:opacity-100 transition-opacity"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-body text-[11px] tracking-[0.2em] uppercase opacity-40 mb-6">
              Contact
            </h4>
            <div className="space-y-3 font-body text-sm opacity-85">
              <p>{CONTACT.locationShort}</p>
              <p>{CONTACT.email}</p>
              <p>{CONTACT.phone}</p>
            </div>
            <Link
              to="/contact"
              className="inline-block mt-8 font-body text-[12px] tracking-[0.15em] uppercase border border-primary-foreground/30 px-6 py-3 hover:bg-primary-foreground hover:text-foreground transition-all duration-300"
            >
              Request a Private Viewing
            </Link>
          </div>
        </div>

        {/* ── Follow Us (shows once real profile links are added in lib/contact.js) ── */}
        {ACTIVE_SOCIALS.length > 0 && (
        <div className="mt-14 pt-10 border-t border-primary-foreground/10">
          <h4 className="font-body text-[11px] tracking-[0.22em] uppercase opacity-40 mb-6 text-center">
            Follow Us
          </h4>
          <div className="flex items-center justify-center gap-7">
            {ACTIVE_SOCIALS.map(({ label, href, icon: Icon, svg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="opacity-40 hover:opacity-90 transition-opacity duration-300"
              >
                {Icon ? <Icon size={18} strokeWidth={1.75} /> : svg}
              </a>
            ))}
          </div>
        </div>
        )}

        <div className="mt-10 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-[11px] opacity-30 tracking-[0.1em]">
            © {new Date().getFullYear()} Curate Tile. All rights reserved.
          </p>
          <p className="font-body text-[11px] opacity-30 tracking-[0.1em]">
            Curated by Nature, Refined by Design
          </p>
        </div>
      </div>
    </footer>
  );
}
