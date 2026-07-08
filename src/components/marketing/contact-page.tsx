import { ContactInfo } from "@/src/features/contact/components/contact-info";
import { ContactFaq } from "@/src/features/contact/components/contact-faq";
import { ContactFormSection } from "@/src/features/contact/components/contact-form-section";
import { ContactHero } from "@/src/features/contact/components/contact-hero";

export function ContactPage() {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <ContactHero />
      <ContactInfo />
      <ContactFormSection />
      <ContactFaq />
    </main>
  );
}
