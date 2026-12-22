import GalleryLayout from '@/components/gallery/GalleryLayout';
import { STAIRS } from '@/data/galleries';

export default function Stairs() {
  return <GalleryLayout title="Stairs" subtitle="Ascending in Style" images={STAIRS} />;
}
