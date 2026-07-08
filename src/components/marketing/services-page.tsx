import { ServicesProcess } from "@/src/features/services/components/services-process";
import { ServicesCta } from "@/src/features/services/components/services-cta";
import { ServicesHero } from "@/src/features/services/components/services-hero";
import { ServicesOverview } from "@/src/features/services/components/services-overview";

export function ServicesPage() {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <ServicesHero />
      <ServicesOverview />
      <ServicesProcess />
      <ServicesCta />
    </main>
  );
}
