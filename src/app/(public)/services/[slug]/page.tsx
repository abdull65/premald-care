import { notFound } from "next/navigation";

import { services } from "@/src/config/services";
import { Header } from "@/src/components/layout/header";
import { Footer } from "@/src/components/layout/footer";
import ServiceDetailPage from "@/src/components/marketing/service-detail-page";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <ServiceDetailPage service={service} />
      <Footer />
    </>
  );
}
