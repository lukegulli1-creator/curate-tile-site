import GalleryLayout from '@/components/gallery/GalleryLayout';
import { BATHROOMS } from '@/data/galleries';

export default function Bathrooms() {
  return <GalleryLayout title="Bathrooms" subtitle="Sanctuary & Ritual" images={BATHROOMS} />;
}
