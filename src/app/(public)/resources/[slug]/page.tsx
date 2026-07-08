import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { Footer } from "@/src/components/layout/footer";
import { Header } from "@/src/components/layout/header";
import { resources } from "@/src/config/resources";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return resources.map((post) => ({
    slug: post.slug,
  }));
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const post = resources.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="overflow-hidden bg-background pt-28 lg:pt-36">
        <article className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-6 lg:px-8 lg:pb-32">
          <Link
            href="/resources"
            className="mb-8 inline-flex items-center gap-2 text-base font-semibold text-primary transition hover:text-gold"
          >
            <ArrowLeft className="size-4" />
            Back to Resources
          </Link>

          <div className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
                {post.category}
              </p>

              <h1 className="mt-5 font-heading text-5xl leading-tight text-primary sm:text-6xl lg:text-7xl">
                {post.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
                {post.excerpt}
              </p>
            </div>

            <img
              src={post.image}
              alt={post.title}
              className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
            />
          </div>

          <div className="mx-auto mt-16 max-w-7xl">
            <p className="text-xl leading-10 text-muted">
              Caring for a loved one can feel overwhelming, especially when you
              are trying to make the right decision at the right time. Clear,
              practical guidance can help families feel more confident and less
              alone.
            </p>

            <div className="mt-12 space-y-7 text-lg leading-9 text-muted">
              <p>
                At Premald Care, we believe every family deserves information
                that is simple, reassuring, and useful. Whether you are
                exploring care for the first time or reviewing support already
                in place, our goal is to help you understand your options
                clearly.
              </p>

              <h2 className="pt-8 font-heading text-4xl leading-tight text-primary">
                In this guide, we cover:
              </h2>

              <ul className="list-disc space-y-4 pl-6">
                <li>What this topic means for families and loved ones</li>
                <li>Common signs that extra support may be helpful</li>
                <li>How to approach care conversations with confidence</li>
                <li>When professional home care support may be appropriate</li>
              </ul>

              <h2 className="pt-8 font-heading text-4xl leading-tight text-primary">
                How Premald Care can help
              </h2>

              <p>
                Our team provides compassionate, personalised care designed
                around each individual’s routines, preferences, needs, and
                family expectations. We take time to listen first, then build
                support that feels respectful, practical, and dependable.
              </p>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
