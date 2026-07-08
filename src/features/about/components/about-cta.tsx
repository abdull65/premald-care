import Link from "next/link";

import { FadeUp } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function AboutCta() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <FadeUp className="rounded-[40px] bg-white px-4 py-8 text-center shadow-sm sm:p-12 lg:p-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Ready to talk?
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
          Finding the right care starts with a conversation.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-muted">
          Whether you need support soon or you are planning ahead, our friendly
          team is here to listen, guide you, and help you choose the right next
          step.
        </p>

        <Button
          asChild
          className="mt-8 h-14 rounded-full bg-primary px-8 text-white hover:bg-primary/90"
        >
          <Link href="/contact">Arrange a Consultation</Link>
        </Button>
      </FadeUp>
    </section>
  );
}
