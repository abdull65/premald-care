import { CareJourneySection } from "@/src/features/home/component/care-journey-section";
import { CtaSection } from "@/src/features/home/component/cta-section";
import { HeroSection } from "@/src/features/home/component/hero-section";
// import { NewsletterSection } from "@/src/features/home/component/newsletter-section";
import { ServicesSection } from "@/src/features/home/component/services-section";
import { TestimonialsSection } from "@/src/features/home/component/testimonials-section";
import { TrustBar } from "@/src/features/home/component/trust-bar";
import { WhyChooseUsSection } from "@/src/features/home/component/why-choose-us-section";
import { AccreditationSection } from "./accreditation-section";

export function Homepage() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <TrustBar />
      <AccreditationSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <CareJourneySection />
      <CtaSection />
      <TestimonialsSection />
      {/* <NewsletterSection /> */}
    </main>
  );
}
