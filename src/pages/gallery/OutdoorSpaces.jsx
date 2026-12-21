import GalleryLayout from '@/components/gallery/GalleryLayout';
import { OUTDOOR } from '@/data/galleries';

export default function OutdoorSpaces() {
  return <GalleryLayout title="Outdoor Spaces" subtitle="Exterior Living" images={OUTDOOR} />;
}
