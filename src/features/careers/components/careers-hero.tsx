import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";

export function CareersHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
        <FadeUp className="flex flex-col justify-center px-4 py-8 sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Careers at Premald Care
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-none text-primary sm:text-6xl lg:text-7xl">
            Make a meaningful difference through care.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
            We believe great care starts with compassionate people. Premald Care
            is built by people who treat every client with dignity, patience,
            and respect.
          </p>
        </FadeUp>

        <FadeIn>
          <HoverImage
            src="/images/making-difference.png"
            alt="A professional Premald Care carer"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
          />
        </FadeIn>
      </div>
    </section>
  );
}
