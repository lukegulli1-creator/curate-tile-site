import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Home from './pages/Home';
import HomeDraft from './pages/HomeDraft';
import Products from './pages/Products';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Kitchens from './pages/gallery/Kitchens';
import Bathrooms from './pages/gallery/Bathrooms';
import FocalWalls from './pages/gallery/FocalWalls';
import OutdoorSpaces from './pages/gallery/OutdoorSpaces';
import CommercialSpaces from './pages/gallery/CommercialSpaces';
import Bedrooms from './pages/gallery/Bedrooms';
import PoolApplications from './pages/gallery/PoolApplications';
import Art from './pages/gallery/Art';
import LivingRoom from './pages/gallery/LivingRoom';
import Stairs from './pages/gallery/Stairs';
import Showcase from './pages/insights/Showcase';
import Events from './pages/insights/Events';
import InsightsPage from './pages/insights/Insights';
import ShowcaseDetail from './pages/insights/ShowcaseDetail';

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home-draft" element={<HomeDraft />} />
          <Route path="/products" element={<Products />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery/kitchens" element={<Kitchens />} />
          <Route path="/gallery/bathrooms" element={<Bathrooms />} />
          <Route path="/gallery/bedrooms" element={<Bedrooms />} />
          <Route path="/gallery/statement-walls" element={<FocalWalls />} />
          <Route path="/gallery/focal-walls" element={<FocalWalls />} />
          <Route path="/gallery/pool-applications" element={<PoolApplications />} />
          <Route path="/gallery/outdoor-spaces" element={<OutdoorSpaces />} />
          <Route path="/gallery/commercial-spaces" element={<CommercialSpaces />} />
          <Route path="/gallery/art" element={<Art />} />
          <Route path="/gallery/living-room" element={<LivingRoom />} />
          <Route path="/gallery/stairs" element={<Stairs />} />
          <Route path="/insights/showcase" element={<Showcase />} />
          <Route path="/insights/events" element={<Events />} />
          <Route path="/insights/insights" element={<InsightsPage />} />
          <Route path="/insights/showcase/:id" element={<ShowcaseDetail />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}
