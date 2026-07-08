import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import {
  FadeIn,
  FadeUp,
  HoverCard,
  HoverImage,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";
import { services } from "@/src/config/services";

interface ServiceDetailPageProps {
  service: (typeof services)[number];
}

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const relatedServices = services.filter((item) => item.slug !== service.slug);

  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <article className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <Link
          href="/services"
          className="mb-8 inline-flex items-center gap-2 text-base font-semibold text-primary transition hover:text-gold"
        >
          <ArrowLeft className="size-4" />
          Back to Services
        </Link>

        <section className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
          <FadeUp className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              Care service
            </p>

            <h1 className="mt-5 font-heading text-5xl leading-tight text-primary sm:text-6xl lg:text-7xl">
              {service.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
              {service.excerpt}
            </p>

            <Button
              asChild
              className="mt-8 h-14 w-fit rounded-full bg-primary px-7 text-white hover:bg-primary/90"
            >
              <Link href="/contact">Discuss This Service</Link>
            </Button>
          </FadeUp>

          <FadeIn>
            <HoverImage
              src={service.image}
              alt={service.title}
              className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
            />
          </FadeIn>
        </section>

        <section className="grid gap-12 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <FadeUp>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              About this service
            </p>

            <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
              Support shaped around daily life.
            </h2>
          </FadeUp>

          <FadeUp transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}>
            <p className="text-lg leading-9 text-muted">
              {service.description}
            </p>
          </FadeUp>
        </section>

        <section className="rounded-[40px] bg-white p-8 shadow-sm sm:p-12 lg:p-16">
          <FadeUp className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              What this can include
            </p>

            <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
              Practical support delivered with dignity.
            </h2>
          </FadeUp>

          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {service.includes.map((item) => (
              <StaggerItem key={item}>
                <div className="flex gap-4 rounded-2xl bg-background p-5">
                  <CheckCircle2 className="mt-1 size-6 shrink-0 text-gold" />
                  <p className="text-lg leading-8 text-muted">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section className="py-24 lg:py-20">
          <FadeUp className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              Explore more services
            </p>

            <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
              More ways we can support you.
            </h2>
          </FadeUp>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {relatedServices.map((item) => {
              const Icon = item.icon;

              return (
                <StaggerItem key={item.slug}>
                  <HoverCard className="h-full rounded-3xl bg-white p-8 shadow-sm">
                    <Icon className="size-10 text-gold" />

                    <h3 className="mt-8 text-2xl font-semibold text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-lg leading-8 text-muted">
                      {item.excerpt}
                    </p>

                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-primary transition hover:text-gold"
                    >
                      Learn More
                      <ArrowRight className="size-4" />
                    </Link>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        <section className="rounded-[40px] bg-primary p-8 text-center text-white shadow-sm sm:p-12 lg:p-16">
          <FadeUp>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
              Need guidance?
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Not sure if {service.title.toLowerCase()} is right for you?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-white/75">
              Speak with our team and we will help you understand the most
              suitable care options for your situation.
            </p>

            <Button
              asChild
              className="mt-8 h-14 rounded-full bg-white px-8 text-primary hover:bg-white/90"
            >
              <Link href="/contact">Speak With Our Team</Link>
            </Button>
          </FadeUp>
        </section>
      </article>
    </main>
  );
}
