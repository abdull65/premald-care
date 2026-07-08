import { LegalLayout } from "./legal-layout";

export function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      intro="These terms explain the general conditions for using the Premald Care website."
    >
      <p>Last updated: July 2026</p>

      <h2>Website use</h2>
      <p>
        This website is provided for general information about Premald Care and
        the care services we offer. By using this website, you agree to use it
        responsibly and lawfully.
      </p>

      <h2>Information on this website</h2>
      <p>
        We aim to keep information accurate and up to date, but website content
        should not be treated as medical, legal, or professional care advice.
      </p>

      <h2>Care enquiries</h2>
      <p>
        Submitting an enquiry does not create a care agreement. Any care service
        arrangement will be subject to assessment, availability, and formal
        agreement.
      </p>

      <h2>External links</h2>
      <p>
        This website may include links to third-party websites. Premald Care is
        not responsible for the content or practices of those websites.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The latest version will be
        available on this page.
      </p>
    </LegalLayout>
  );
}
