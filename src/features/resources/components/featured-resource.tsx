import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";
import { featuredResource } from "@/src/config/resources";

export function FeaturedResource() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-6 lg:px-8 lg:pt-32">
      <div className="grid overflow-hidden rounded-[40px] bg-primary text-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
        <FadeIn>
          <HoverImage
            src={featuredResource.image}
            alt={featuredResource.title}
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
          />
        </FadeIn>

        <FadeUp className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Featured resource
          </p>

          <h2 className="mt-5 font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {featuredResource.title}
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-white/75">
            {featuredResource.excerpt}
          </p>

          <Link
            href={`/resources/${featuredResource.slug}`}
            className="mt-8 inline-flex w-fit items-center gap-2 text-base font-semibold text-white transition hover:text-gold"
          >
            Read Featured Guide
            <ArrowRight className="size-4" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
