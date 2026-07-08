import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  FadeUp,
  HoverCard,
  HoverImage,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { resourceCategories, resources } from "@/src/config/resources";

export function ResourcesGrid() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-18 sm:px-6 lg:px-8 lg:py-20">
      <FadeUp className="flex flex-col gap-10 md:gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Latest resources
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-none text-primary sm:text-5xl lg:text-6xl">
            Practical articles for better care decisions.
          </h2>
        </div>

        <div className="flex flex-wrap gap-4">
          {resourceCategories.map((category, index) => (
            <button
              key={category}
              className={
                index === 0
                  ? "h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white"
                  : "h-11 rounded-full border border-border bg-white px-5 text-sm font-semibold text-primary/70 transition hover:border-primary hover:text-primary"
              }
            >
              {category}
            </button>
          ))}
        </div>
      </FadeUp>

      <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((post) => (
          <StaggerItem key={post.slug}>
            <HoverCard className="h-full">
              <Link
                href={`/resources/${post.slug}`}
                className="group block h-full"
              >
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                  <HoverImage
                    src={post.image}
                    alt={post.title}
                    className="h-[240px] w-full object-cover"
                  />
                </div>

                <div className="mt-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                    {post.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold leading-snug text-primary">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-lg leading-8 text-muted">
                    {post.excerpt}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-primary transition group-hover:text-gold">
                    Read More
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </HoverCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
