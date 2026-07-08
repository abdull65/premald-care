import Link from "next/link";

import { Button } from "@/src/components/ui/button";
import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { services } from "@/src/config/services";

export function ServicesSection() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-gold">
              Care services
            </p>

            <h2 className="font-heading text-4xl leading-tight tracking-[-0.02em] text-primary sm:text-5xl lg:text-6xl">
              Support shaped around everyday life
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-9 text-muted">
              From daily visits to specialist support, our care services are
              designed to help people feel safe, respected, and comfortable at
              home.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="h-14 w-fit rounded-2xl border-primary/20 px-8 text-base font-medium text-primary transition hover:-translate-y-0.5 hover:bg-primary/5"
          >
            <Link href="/services">View All Services</Link>
          </Button>
        </FadeUp>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service) => {
            const Icon = service.icon;

            return (
              <StaggerItem key={service.title}>
                <HoverCard className="group h-full rounded-3xl border border-border bg-white p-7 shadow-[0_10px_40px_rgba(16,43,106,0.06)] transition duration-300 hover:border-primary/15 hover:shadow-[0_24px_60px_rgba(16,43,106,0.12)]">
                  <div className="grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold transition group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-7" />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold leading-snug text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-base leading-8 text-muted">
                    {service.excerpt}
                  </p>
                    </HoverCard>
                </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
