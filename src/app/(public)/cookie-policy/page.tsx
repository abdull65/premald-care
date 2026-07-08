import { Footer } from "@/src/components/layout/footer";
import { Header } from "@/src/components/layout/header";
import { CookiePolicyPage } from "@/src/features/legal/components/cookies-page";

export default function Page() {
  return (
    <>
      <Header />
      <CookiePolicyPage />
      <Footer />
    </>
  );
}
