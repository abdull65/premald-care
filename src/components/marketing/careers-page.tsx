import { CareersCta } from "@/src/features/careers/components/careers-cta";
import { CareersEmptyState } from "@/src/features/careers/components/careers-empty-state";
import { CareersHero } from "@/src/features/careers/components/careers-hero";

export function CareersPage() {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <CareersHero />
      <CareersEmptyState />
      <CareersCta />
    </main>
  );
}
