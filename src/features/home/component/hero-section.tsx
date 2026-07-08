"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

import { FadeUp, HoverImage } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

const heroVisuals = [
  {
    image: "/images/making-difference.png",
    alt: "A Premald carer supporting an elderly woman at home",
    cardTitle: "Care that feels personal",
    cardText:
      "Tailored support shaped around each person’s needs, routine, and comfort.",
  },
  {
    image: "/images/premald-team.jpg",
    alt: "A caregiver helping an elderly client with everyday living at home",
    cardTitle: "Support with everyday living",
    cardText:
    "Helping clients enjoy familiar routines with confidence and independence.",
  },
  {
    image: "/images/everyday-living.jpg",
    alt: "A caregiver sharing warm companionship with an elderly client",
    cardTitle: "Meaningful companionship",
    cardText:
      "Building trusted relationships that reduce loneliness and promote wellbeing.",
  },
];

const SLIDE_DURATION = 6500;
const FADE_DURATION = 0.8;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVisual = heroVisuals[activeIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroVisuals.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-background pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <FadeUp className="max-w-2xl">
            <h1 className="font-heading text-[3.8rem] leading-[1.05] tracking-[-0.03em] text-primary sm:text-7xl lg:text-[5rem]">
              Making a <br /> Difference in Care
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-9 text-muted lg:text-xl lg:leading-10">
              Compassionate, respectful, and professional care that helps you or
              your loved one live safely, comfortably, and independently at
              home.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                className="h-14 rounded-2xl bg-primary px-8 text-base font-medium text-white shadow-[0_14px_32px_rgba(16,43,106,0.18)] transition hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <Link href="/contact">Book a Free Assessment</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-14 rounded-2xl border-primary/20 px-8 text-base font-medium text-primary transition hover:-translate-y-0.5 hover:bg-primary/5"
              >
                <Link href="/services">Explore Care Services</Link>
              </Button>
            </div>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="size-10 rounded-full border-2 border-background bg-primary/10"
                    />
                  ))}
                </div>

                <p className="text-sm leading-5 text-muted md:text-base">
                  Families supported with care and compassion
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="relative">
            <div className="absolute -left-10 top-10 hidden size-56 rounded-full bg-gold/15 blur-3xl lg:block" />
            <div className="absolute -right-10 bottom-10 hidden size-72 rounded-full bg-primary/10 blur-3xl lg:block" />

            <div className="relative overflow-hidden rounded-[40px] bg-white p-2 shadow-[0_28px_90px_rgba(16,43,106,0.14)]">
              <div className="relative h-[430px] overflow-hidden rounded-[32px] sm:h-[540px] lg:h-[640px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVisual.image}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: FADE_DURATION, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <motion.div
                      initial={{ scale: 1 }}
                      animate={{ scale: 1.06 }}
                      transition={{
                        duration: SLIDE_DURATION / 1000,
                        ease: "linear",
                      }}
                      className="h-full w-full"
                    >
                      <HoverImage
                        src={activeVisual.image}
                        alt={activeVisual.alt}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVisual.cardTitle}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute right-6 bottom-6 left-6 rounded-[28px] border border-white/40 bg-white/90 p-5 shadow-[0_18px_50px_rgba(16,43,106,0.14)] backdrop-blur-xl sm:right-auto sm:left-8 sm:max-w-[360px]"
                >
                  <div className="flex items-start gap-3">
                    <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold">
                      <BadgeCheck className="size-6" />
                    </div>

                    <div>
                      <p className="text-lg font-semibold leading-snug text-primary">
                        {activeVisual.cardTitle}
                      </p>
                      <p className="mt-1 text-base leading-7 text-muted">
                        {activeVisual.cardText}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              {heroVisuals.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group h-2 w-12 overflow-hidden rounded-full bg-primary/15"
                  aria-label={`Show hero image ${index + 1}`}
                >
                  <span
                    className={
                      activeIndex === index
                        ? "block h-full origin-left animate-[hero-progress_6.5s_linear_forwards] rounded-full bg-primary"
                        : "block h-full w-0 rounded-full bg-primary"
                    }
                  />
                </button>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
