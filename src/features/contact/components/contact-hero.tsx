import { FadeIn, FadeUp, HoverImage } from "@/src/components/animations";

export function ContactHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-[40px] bg-white shadow-sm lg:grid-cols-[1fr_560px]">
        <FadeUp className="flex flex-col justify-center px-4 py-8 sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Contact Premald Care
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-none text-primary sm:text-6xl lg:text-7xl">
            Finding the right care starts with a conversation.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">
            Whether you need support soon or you are planning ahead, our team is
            here to listen, answer your questions, and guide you through the
            next step.
          </p>
        </FadeUp>

        <FadeIn>
          <HoverImage
            src="/images/making-difference.png"
            alt="A carer speaking with an elderly client"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
          />
        </FadeIn>
      </div>
    </section>
  );
}
