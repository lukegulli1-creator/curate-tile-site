import { forwardRef } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

// While someone is browsing the hidden /demo preview, keep every internal link
// inside /demo. On the real site this behaves exactly like react-router's Link.
export const inDemo = (pathname) => pathname === '/demo' || pathname.startsWith('/demo/');
export const stripDemo = (pathname) => (inDemo(pathname) ? pathname.slice(5) || '/' : pathname);

export function useSitePath(to) {
  const { pathname } = useLocation();
  if (!inDemo(pathname) || typeof to !== 'string' || !to.startsWith('/') || inDemo(to.split('?')[0])) return to;
  return to === '/' ? '/demo' : '/demo' + to;
}

const Link = forwardRef(function Link({ to, ...props }, ref) {
  return <RouterLink ref={ref} to={useSitePath(to)} {...props} />;
});

export default Link;
