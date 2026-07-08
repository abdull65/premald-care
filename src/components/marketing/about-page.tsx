import { AboutCta } from "@/src/features/about/components/about-cta";
import { AboutHero } from "@/src/features/about/components/about-hero";
import { CarePhilosophy } from "@/src/features/about/components/care-philosophy";
import { Leadership } from "@/src/features/about/components/leadership";
import { MissionValues } from "@/src/features/about/components/mission-values";
import { OurStory } from "@/src/features/about/components/our-story";
import { QualityCommitment } from "@/src/features/about/components/quality-commitment";
import { WhyChoosePremald } from "@/src/features/about/components/why-choose-premald";
import { AccreditationSection } from "./accreditation-section";

export function AboutPage() {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <AboutHero />
      <OurStory />
      <CarePhilosophy />
      <WhyChoosePremald />
      <MissionValues />
      <Leadership />
      <QualityCommitment />
      <AccreditationSection />
      <AboutCta />
    </main>
  );
}
