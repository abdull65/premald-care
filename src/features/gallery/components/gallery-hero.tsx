import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";

export function GalleryHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
        <FadeUp className="flex flex-col justify-center px-4 py-8 sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Gallery
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-none text-primary sm:text-6xl lg:text-7xl">
            A glimpse into care delivered with warmth and dignity.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
            Explore moments that reflect the compassion, professionalism, and
            human connection at the heart of Premald Care.
          </p>
        </FadeUp>

        <FadeIn>
          <HoverImage
            src="/images/making-difference.png"
            alt="A Premald Care professional supporting a client"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
          />
        </FadeIn>
      </div>
    </section>
  );
}
