import GalleryLayout from '@/components/gallery/GalleryLayout';
import { LIVING } from '@/data/galleries';

export default function LivingSpaces() {
  return <GalleryLayout title="Living Spaces" subtitle="Great Rooms & Lounges" images={LIVING} />;
}
