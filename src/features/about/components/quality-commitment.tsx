import { ShieldCheck } from "lucide-react";

import { FadeUp, Stagger, StaggerItem } from "@/src/components/animations";
import { qualityItems } from "@/src/config/about";

export function QualityCommitment() {
  return (
    <section className="bg-primary py-10 text-white lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeUp>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              Quality & commitment
            </p>

            <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Reassuring families through dependable care.
            </h2>
          </FadeUp>

          <FadeUp transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}>
            <p className="text-lg leading-9 text-white/75">
              We take our responsibility seriously. Every person we support
              deserves to feel safe, respected, and confident in the care they
              receive.
            </p>

            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {qualityItems.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <ShieldCheck className="size-5" />
                    </div>

                    <p className="text-lg font-medium">{item}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
