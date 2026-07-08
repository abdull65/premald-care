import { GalleryCta } from "@/src/features/gallery/components/gallery-cta";
import { GalleryGrid } from "@/src/features/gallery/components/gallery-grid";
import { GalleryHero } from "@/src/features/gallery/components/gallery-hero";

export function GalleryPage() {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <GalleryHero />
      <GalleryGrid />
      <GalleryCta />
    </main>
  );
}
