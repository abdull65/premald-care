import { Footer } from "@/src/components/layout/footer";
import { Header } from "@/src/components/layout/header";
import { PrivacyPolicyPage } from "@/src/features/legal/components/privacy-policy-page";

export default function Page() {
  return (
    <>
      <Header />
      <PrivacyPolicyPage />
      <Footer />
    </>
  );
}
