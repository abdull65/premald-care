import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

import { FadeUp, HoverImage } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function CtaSection() {
  return (
    <section className="overflow-hidden bg-primary py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-primary via-[#17397F] to-primary px-8 py-12 shadow-[0_30px_80px_rgba(16,43,106,0.25)] lg:px-14 lg:py-16">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_560px]">
            <div className="max-w-2xl">
              <p className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-gold">
                Let&apos;s talk
              </p>

              <h2 className="font-heading text-4xl leading-tight tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                Ready to give your loved one the care they deserve?
              </h2>

              <p className="mt-6 text-lg leading-9 text-white/80">
                Whether you need occasional support or full-time home care,
                we&apos;re here to listen, answer your questions, and help you
                choose the right care with confidence.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  className="h-14 rounded-2xl bg-white px-8 text-base font-medium text-primary hover:bg-white/95"
                >
                  <Link href="/contact">
                    Book Free Assessment
                    <ArrowRight className="ml-2 size-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-2xl border-white/20 bg-white/5 px-8 text-base font-medium text-white backdrop-blur hover:bg-white/10"
                >
                  <Link href="/contact">
                    <PhoneCall className="mr-2 size-5" />
                    Speak With Our Team
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px]">
              <HoverImage
                src="/images/care-cta.jpg"
                alt="A Premald Care professional supporting an elderly client"
                className="h-[340px] w-full object-cover lg:h-[460px]"
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
