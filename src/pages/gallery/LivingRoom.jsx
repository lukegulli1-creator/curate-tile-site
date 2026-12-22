import GalleryLayout from '@/components/gallery/GalleryLayout';
import { LIVING_ROOMS } from '@/data/galleries';

export default function LivingRoom() {
  return <GalleryLayout title="Living Room & Furnishings" subtitle="Gathering Spaces" images={LIVING_ROOMS} />;
}
