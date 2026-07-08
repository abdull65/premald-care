import { HoverImage, FadeIn, FadeUp } from "@/src/components/animations";

export function OurStory() {
  return (
    <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
      <FadeIn>
        <HoverImage
          src="/images/love-making-difference.png"
          alt="Premald Care team supporting a client"
          className="h-[380px] w-full object-cover lg:h-[560px] rounded-2xl"
        />
      </FadeIn>

      <FadeUp>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Our story
        </p>

        <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
          Built around people, not processes.
        </h2>

        <div className="mt-6 space-y-5 text-lg leading-9 text-muted">
          <p>
            Premald Care was created with a simple belief: people deserve to
            receive care that feels personal, respectful, and genuinely human.
          </p>

          <p>
            We understand that inviting someone into your home, or choosing care
            for a loved one, is a deeply important decision. That is why we lead
            with patience, warmth, and trust.
          </p>

          <p>
            Our role is not only to support daily needs, but to protect dignity,
            encourage independence, and bring reassurance to families.
          </p>
        </div>
      </FadeUp>
    </section>
  );
}
