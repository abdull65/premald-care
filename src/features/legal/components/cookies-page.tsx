import { LegalLayout } from "./legal-layout";

export function CookiePolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookie Policy"
      intro="This policy explains how cookies may be used on the Premald Care website."
    >
      <p>Last updated: July 2026</p>

      <h2>What cookies are</h2>
      <p>
        Cookies are small files stored on your device to help websites function,
        improve user experience, and understand website performance.
      </p>

      <h2>How we may use cookies</h2>
      <p>
        We may use essential cookies to make the website work properly and,
        where applicable, analytics cookies to understand how visitors use the
        site.
      </p>

      <h2>Managing cookies</h2>
      <p>
        You can control or delete cookies through your browser settings.
        Blocking some cookies may affect how the website functions.
      </p>

      <h2>Updates</h2>
      <p>
        We may update this Cookie Policy if the website introduces new tools,
        analytics, or third-party integrations.
      </p>
    </LegalLayout>
  );
}
