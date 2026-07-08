import { FeaturedResource } from "@/src/features/resources/components/featured-resource";
import { ResourcesCta } from "@/src/features/resources/components/resources-cta";
import { ResourcesGrid } from "@/src/features/resources/components/resources-grid";
import { ResourcesHero } from "@/src/features/resources/components/resources-hero";

export function ResourcesPage() {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <ResourcesHero />
      <FeaturedResource />
      <ResourcesGrid />
      <ResourcesCta />
    </main>
  );
}
