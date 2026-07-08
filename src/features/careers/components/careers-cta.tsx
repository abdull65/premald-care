import Link from "next/link";
import { HeartHandshake } from "lucide-react";

import { FadeUp } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function CareersCta() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="grid gap-8 rounded-[40px] bg-primary px-4 py-8 text-white shadow-sm sm:p-12 lg:grid-cols-[0.75fr_1.25fr] lg:p-16">
          <div className="grid size-20 place-items-center rounded-full bg-gold/15 text-gold">
            <HeartHandshake className="size-10" />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              Looking ahead
            </p>

            <h2 className="mt-4 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Future opportunities start with a conversation.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-9 text-white/75">
              Send us a message if you would like to be considered when new
              roles become available. We are always interested in hearing from
              people who share our values.
            </p>

            <Button
              asChild
              className="mt-8 h-14 rounded-full bg-white px-8 text-primary hover:bg-white/90"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
