"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

const accreditations = [
  {
    name: "Dementia Friends",
    image: "/images/accreditations/dementia-friends.png",
  },
  {
    name: "Care Choices",
    image: "/images/accreditations/care-choices.png",
  },
  {
    name: "NHS Choices",
    image: "/images/accreditations/nhs-choices.png",
  },
  {
    name: "Homecare.co.uk",
    image: "/images/accreditations/home-care.png",
  },
  {
    name: "You & I CARE",
    image: "/images/accreditations/you-i-care.png",
  },
  {
    name: "Essex County Council",
    image: "/images/accreditations/essex-county-council.webp",
  },
  {
    name: "Surrey Care Association",
    image: "/images/accreditations/surrey-care-association.png",
  },
];

export function AccreditationSection() {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
    },
    [
      Autoplay({
        delay: 2200,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  return (
    <section className="bg-white py-10 lg:py-10">
      <div className="mx-auto max-w-[1440px] px-8 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Accreditation
          </p>

          <h2 className="mt-3 font-heading text-3xl leading-tight text-primary sm:text-5xl">
            Trusted connections in care.
          </h2>
        </div>

        <div ref={emblaRef} className="mt-10 overflow-hidden">
          <div className="flex">
            {accreditations.map((item) => (
              <div
                key={item.name}
                className="min-w-0 shrink-0 grow-0 basis-[82%] pr-4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
              >
                <div className="grid h-28 place-items-center rounded-3xl border border-border bg-background px-8 shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
