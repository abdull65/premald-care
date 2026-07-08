import Link from "next/link";
import { BriefcaseBusiness } from "lucide-react";

import { FadeUp } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function CareersEmptyState() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <FadeUp className="rounded-[40px] border border-border bg-white px-4 py-8 text-center shadow-sm sm:p-12 lg:p-16">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-gold/10 text-gold">
          <BriefcaseBusiness className="size-10" />
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          No current vacancies
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
          We are not hiring right now, but we would still love to hear from you.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-muted">
          If you are kind, dependable, and passionate about supporting people at
          home, you are welcome to get in touch so we can consider you for
          future opportunities.
        </p>

        <Button
          asChild
          className="mt-8 h-14 rounded-full bg-primary px-8 text-white hover:bg-primary/90"
        >
          <Link href="/contact">Register Your Interest</Link>
        </Button>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
          {["Compassionate", "Reliable", "Respectful"].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-background px-5 py-4 text-lg font-medium text-primary"
            >
              {item}
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
