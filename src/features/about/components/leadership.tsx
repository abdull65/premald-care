import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";

export function Leadership() {
  return (
    <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-12 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-20">
      <FadeUp>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          The people behind the care
        </p>

        <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
          Led by people who believe care should feel personal.
        </h2>

        <div className="mt-6 space-y-5 text-lg leading-9 text-muted">
          <p>
            Behind Premald Care is a team committed to delivering support with
            compassion, professionalism, and respect.
          </p>

          <p>
            From care coordinators to care professionals, every member of our
            team plays a part in making people feel safe, valued, and supported.
          </p>
        </div>
      </FadeUp>

      <FadeIn>
        <HoverImage
          src="/images/premald-care-team.jpg"
          alt="Premald Care leadership team"
          className="h-[380px] w-full object-cover lg:h-[520px] rounded-2xl"
        />
      </FadeIn>
    </section>
  );
}
