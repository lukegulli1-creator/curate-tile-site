import GalleryLayout from '@/components/gallery/GalleryLayout';
import { COMMERCIAL } from '@/data/galleries';

export default function CommercialSpaces() {
  return <GalleryLayout title="Commercial Spaces" subtitle="Hospitality & Retail" images={COMMERCIAL} />;
}
