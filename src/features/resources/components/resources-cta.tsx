import Link from "next/link";

import { FadeUp } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function ResourcesCta() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="rounded-[40px] bg-primary px-4 py-8 text-center text-white shadow-sm sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Need personal guidance?
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Helpful articles are a start. A conversation can make things
            clearer.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-white/75">
            If you are unsure what kind of care is right, speak with our team
            and we will help guide you through the next step.
          </p>

          <Button
            asChild
            className="mt-8 h-14 rounded-full bg-white px-8 text-primary hover:bg-white/90"
          >
            <Link href="/contact">Speak With Our Team</Link>
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}
