import { Footer } from "@/src/components/layout/footer";
import { Header } from "@/src/components/layout/header";
import { AccessibilityPage } from "@/src/features/legal/components/accessibility-page";

export default function Page() {
  return (
    <>
      <Header />
      <AccessibilityPage />
      <Footer />
    </>
  );
}
