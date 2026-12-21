import GalleryLayout from '@/components/gallery/GalleryLayout';
import { BEDROOMS } from '@/data/galleries';

export default function Bedrooms() {
  return <GalleryLayout title="Bedrooms" subtitle="Private Retreats" images={BEDROOMS} />;
}
