import { Footer } from "@/src/components/layout/footer";
import { Header } from "@/src/components/layout/header";
import { TermsPage } from "@/src/features/legal/components/terms-page";

export default function Page() {
  return (
    <>
      <Header />
      <TermsPage />
      <Footer />
    </>
  );
}
