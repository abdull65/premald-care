"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";
import { testimonials } from "@/src/config/home";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });

  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-20">
      <div className="absolute -left-24 top-20 size-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-24 bottom-20 size-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-gold">
              Testimonials
            </p>

            <h2 className="font-heading text-4xl leading-tight tracking-[-0.02em] text-primary sm:text-5xl lg:text-6xl">
              Real words from families who trust us
            </h2>

            <p className="mt-6 text-lg leading-9 text-muted">
              Families choose Premald Care because they want more than support —
              they want kindness, consistency, and peace of mind.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => emblaApi?.scrollPrev()}
              className="size-12 rounded-full border-primary/15 bg-white text-primary shadow-sm hover:bg-primary hover:text-white"
            >
              <ArrowLeft className="size-5" />
              <span className="sr-only">Previous testimonial</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => emblaApi?.scrollNext()}
              className="size-12 rounded-full border-primary/15 bg-white text-primary shadow-sm hover:bg-primary hover:text-white"
            >
              <ArrowRight className="size-5" />
              <span className="sr-only">Next testimonial</span>
            </Button>
          </div>
        </FadeUp>

        <div ref={emblaRef} className="mt-14 overflow-hidden">
          <Stagger className="-ml-5 flex">
            {testimonials.map((testimonial) => (
              <StaggerItem
                key={testimonial.name}
                className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <HoverCard className="relative flex h-full min-h-[410px] flex-col overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-[0_10px_40px_rgba(16,43,106,0.06)]">
                  <Quote className="absolute right-7 top-7 size-14 text-gold/15" />

                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-5 fill-gold text-gold" />
                    ))}
                  </div>

                  <p className="mt-8 flex-1 text-lg leading-9 text-muted">
                    “{testimonial.quote}”
                  </p>

                  <div className="mt-10 flex items-center gap-4 border-t border-border pt-6">
                    <div className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-lg font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-lg font-semibold text-primary">
                        {testimonial.name}
                      </p>
                      <p className="mt-1 text-base text-muted">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
