import Link from "next/link";

import { FadeUp } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function ServicesCta() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <FadeUp className="rounded-[40px] bg-primary px-4 py-8 text-center text-white shadow-sm sm:p-12 lg:p-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Need help choosing?
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
          Let’s find the right care service together.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-white/75">
          You do not need to know exactly what service you need before speaking
          with us. Tell us what is happening, and we will help guide you.
        </p>

        <Button
          asChild
          className="mt-8 h-14 rounded-full bg-white px-8 text-primary hover:bg-white/90"
        >
          <Link href="/contact">Speak With Our Team</Link>
        </Button>
      </FadeUp>
    </section>
  );
}