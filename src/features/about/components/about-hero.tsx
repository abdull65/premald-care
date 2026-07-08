import Link from "next/link";

import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function AboutHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-2 sm:px-2 lg:px-6">
      <div className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
        <FadeUp className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            About Premald Care
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-none text-primary sm:text-6xl lg:text-7xl">
            Care built on compassion, delivered with dignity.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
            Premald Care supports people to live safely, confidently, and
            independently in the comfort of their own homes.
          </p>

          <Button
            asChild
            className="mt-8 h-14 w-fit rounded-full bg-primary px-7 text-white hover:bg-primary/90"
          >
            <Link href="/contact">Speak With Our Team</Link>
          </Button>
        </FadeUp>

        <FadeIn>
          <HoverImage
            src="/images/making-difference.png"
            alt="A Premald carer supporting an elderly woman"
            className="h-[320px] w-full object-cover object-center sm:h-[420px] lg:h-full"
          />
        </FadeIn>
      </div>
    </section>
  );
}
