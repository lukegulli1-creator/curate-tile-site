import GalleryLayout from '@/components/gallery/GalleryLayout';
import { KITCHENS } from '@/data/galleries';

export default function Kitchens() {
  return <GalleryLayout title="Kitchens" subtitle="Culinary Spaces" images={KITCHENS} />;
}
