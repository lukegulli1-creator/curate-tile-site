import GalleryLayout from '@/components/gallery/GalleryLayout';
import { STATEMENT_WALLS } from '@/data/galleries';

export default function FocalWalls() {
  return <GalleryLayout title="Statement Walls" subtitle="Architectural Statements" images={STATEMENT_WALLS} />;
}
