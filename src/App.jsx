import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import DemoLayout from './components/demo/DemoLayout';
import DemoProducts from './pages/demo/DemoProducts';
import { DemoGalleryIndex, DemoGalleryRoom } from './pages/demo/DemoGallery';
import DemoAbout from './pages/demo/DemoAbout';
import DemoContact from './pages/demo/DemoContact';
import { DemoShowcase, DemoShowcaseDetail, DemoEvents, DemoArticles } from './pages/demo/DemoInsights';

// 12/29/26: Wendy & Lesley chose the new design ("working off the new template"),
// so the redesigned pages are now the real site. The old /demo address still works.
// The previous pages (src/pages/Products.jsx, About.jsx, Contact.jsx, Gallery.jsx, gallery/*, insights/*)
// are no longer routed; they are kept for reference only.
const sitePages = (
  <>
    <Route index element={<Home />} />
    <Route path="products" element={<DemoProducts />} />
    <Route path="gallery" element={<DemoGalleryIndex />} />
    <Route path="gallery/:room" element={<DemoGalleryRoom />} />
    <Route path="about" element={<DemoAbout />} />
    <Route path="contact" element={<DemoContact />} />
    <Route path="insights/showcase" element={<DemoShowcase />} />
    <Route path="insights/showcase/:id" element={<DemoShowcaseDetail />} />
    <Route path="insights/events" element={<DemoEvents />} />
    <Route path="insights/insights" element={<DemoArticles />} />
  </>
);

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ScrollToTop />
      <Routes>
        <Route path="/home-draft" element={<Navigate to="/" replace />} />
        <Route path="/" element={<DemoLayout />}>{sitePages}</Route>
        <Route path="/demo" element={<DemoLayout />}>{sitePages}</Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}
