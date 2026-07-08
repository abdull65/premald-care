import { LegalLayout } from "./legal-layout";

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This policy explains how Premald Care collects, uses, and protects personal information submitted through this website."
    >
      <p>Last updated: July 2026</p>

      <h2>Information we collect</h2>
      <p>
        We may collect personal information such as your name, phone number,
        email address, and enquiry details when you contact us through our
        website.
      </p>

      <h2>How we use your information</h2>
      <p>
        We use your information to respond to enquiries, provide information
        about our care services, arrange consultations, and improve our
        communication with families and clients.
      </p>

      <h2>Keeping your information safe</h2>
      <p>
        We take reasonable steps to protect personal information and only keep
        it for as long as necessary for the purpose it was collected.
      </p>

      <h2>Sharing your information</h2>
      <p>
        We do not sell personal information. We may share information only when
        required to provide services, comply with legal obligations, or protect
        the safety of clients and staff.
      </p>

      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal
        information by contacting Premald Care.
      </p>

      <h2>Contact us</h2>
      <p>For privacy questions, contact us at info@premaldcare.co.uk.</p>
    </LegalLayout>
  );
}
