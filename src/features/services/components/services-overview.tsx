import Link from "next/link";

import {
  HoverCard,
  HoverImage,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { services } from "@/src/config/services";
import { ArrowRight } from "lucide-react";

export function ServicesOverview() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="rounded-[40px] border border-border bg-white p-6 shadow-sm sm:p-8 lg:p-12">
        <Stagger className="divide-y divide-border">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <StaggerItem key={service.title} className="py-8">
                <HoverCard className="grid gap-6 py-10 first:pt-0 last:pb-0 md:grid-cols-[120px_1fr_360px] md:items-center lg:gap-10">
                  <div className="grid size-20 place-items-center rounded-3xl bg-background text-gold sm:size-24">
                    <Icon className="size-9" />
                  </div>

                  <div>
                    <h2 className="text-3xl font-semibold text-primary">
                      {service.title}
                    </h2>

                    <p className="mt-4 max-w-xl text-lg leading-9 text-muted">
                      {service.description}
                    </p>

                    <Link
                      href={service.href}
                      className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-primary transition hover:text-gold"
                    >
                      Learn More
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>

                  <div className="overflow-hidden rounded-3xl">
                    <HoverImage
                      src={service.image}
                      alt={service.title}
                      className="h-[220px] w-full object-cover md:h-[190px]"
                    />
                  </div>
                </HoverCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
