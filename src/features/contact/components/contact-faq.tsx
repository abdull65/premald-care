import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { contactFaqs } from "@/src/config/contact";

export function ContactFaq() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Before you contact us
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            A few helpful answers.
          </h2>
        </FadeUp>

        <Stagger className="mx-auto mt-14 grid max-w-5xl gap-5">
          {contactFaqs.map((item) => (
            <StaggerItem key={item.question}>
              <HoverCard className="rounded-3xl border border-border bg-background p-7 shadow-sm">
                <h3 className="text-2xl font-semibold text-primary">
                  {item.question}
                </h3>

                <p className="mt-4 text-lg leading-9 text-muted">
                  {item.answer}
                </p>
              </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
