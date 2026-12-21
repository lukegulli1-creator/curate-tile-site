import GalleryLayout from '@/components/gallery/GalleryLayout';
import { POOLS } from '@/data/galleries';

export default function PoolApplications() {
  return <GalleryLayout title="Pool Applications" subtitle="Pool Tiles & Mosaic" images={POOLS} />;
}
