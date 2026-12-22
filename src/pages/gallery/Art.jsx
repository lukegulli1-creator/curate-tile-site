import GalleryLayout from '@/components/gallery/GalleryLayout';
import { ART } from '@/data/galleries';

export default function Art() {
  return <GalleryLayout title="Art" subtitle="Mosaic & Glass Artistry" images={ART} />;
}
