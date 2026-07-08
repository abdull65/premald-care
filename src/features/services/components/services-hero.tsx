import Link from "next/link";

import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function ServicesHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
        <FadeUp className="flex flex-col justify-center px-4 py-8 sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Our care services
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-none text-primary sm:text-6xl lg:text-7xl">
            Personalised care for every stage of support.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
            From a few hours of help each week to dedicated live-in care, we
            provide thoughtful support that fits around each person’s life,
            routines, and preferences.
          </p>

          <Button
            asChild
            className="mt-8 h-14 w-fit rounded-full bg-primary px-7 text-white hover:bg-primary/90"
          >
            <Link href="/contact">Discuss Your Care Needs</Link>
          </Button>
        </FadeUp>

        <FadeIn>
          <HoverImage
            src="/images/making-difference.png"
            alt="A carer supporting an elderly woman"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
          />
        </FadeIn>
      </div>
    </section>
  );
}
