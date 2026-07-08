import { Check } from "lucide-react";

import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { whyChooseUs } from "@/src/config/home";

export function WhyChooseUsSection() {
  return (
    <section className="bg-background py-20 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-gold">
            Why choose Premald Care
          </p>

          <h2 className="font-heading text-4xl leading-tight tracking-[-0.02em] text-primary sm:text-5xl lg:text-6xl">
            Care built on trust, dignity, and compassion
          </h2>

          <p className="mt-6 text-lg leading-9 text-muted">
            Every person deserves care that feels personal. We focus on building
            meaningful relationships while providing safe, dependable support.
          </p>
        </FadeUp>

        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((stat) => (
            <StaggerItem key={stat.label}>
              <HoverCard className="h-full rounded-3xl border border-border bg-white p-8 text-center shadow-[0_10px_40px_rgba(16,43,106,0.06)]">
                <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold">
                  <Check className="size-7" />
                </div>

                <p className="mt-6 text-4xl font-semibold text-primary">
                  {stat.value}
                </p>

                <p className="mt-3 text-base leading-7 text-muted">
                  {stat.label}
                </p>
              </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
