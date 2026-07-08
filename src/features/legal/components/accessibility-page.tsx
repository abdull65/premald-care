import { LegalLayout } from "./legal-layout";

export function AccessibilityPage() {
  return (
    <LegalLayout
      eyebrow="Accessibility"
      title="Accessibility Statement"
      intro="Premald Care is committed to making this website clear, usable, and accessible for as many people as possible."
    >
      <p>Last updated: July 2026</p>

      <h2>Our commitment</h2>
      <p>
        We aim to provide a website that is easy to navigate, readable, and
        usable across different devices and assistive technologies.
      </p>

      <h2>Accessibility features</h2>
      <ul>
        <li>Clear page structure and headings</li>
        <li>Readable typography and generous spacing</li>
        <li>Keyboard-friendly navigation</li>
        <li>Descriptive alternative text for meaningful images</li>
        <li>Responsive layouts for mobile and desktop users</li>
      </ul>

      <h2>Ongoing improvements</h2>
      <p>
        Accessibility is an ongoing process. We will continue reviewing and
        improving the website as content and features are added.
      </p>

      <h2>Feedback</h2>
      <p>
        If you experience difficulty using this website, please contact us at
        info@premaldcare.co.uk so we can help.
      </p>
    </LegalLayout>
  );
}
