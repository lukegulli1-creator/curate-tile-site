import { Link, useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="font-heading text-7xl font-light text-muted-foreground">404</h1>
        <h2 className="font-heading text-3xl">Page Not Found</h2>
        <p className="font-body text-sm text-muted-foreground">
          The page "{location.pathname.substring(1)}" could not be found.
        </p>
        <Link
          to="/"
          className="inline-block font-body text-[12px] tracking-[0.15em] uppercase border border-foreground px-8 py-4 hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
