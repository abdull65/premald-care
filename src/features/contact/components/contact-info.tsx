import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { contactItems } from "@/src/config/contact";

export function ContactInfo() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-6 lg:px-8 lg:pt-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <FadeUp>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Get in touch
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            Speak with a friendly member of our care team.
          </h2>
        </FadeUp>

        <FadeUp transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}>
          <p className="text-lg leading-9 text-muted">
            Reach out with any questions about care, availability, assessments,
            or how we can support you or your loved one at home.
          </p>
        </FadeUp>
      </div>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {contactItems.map((item) => {
          const Icon = item.icon;

          const content = (
            <HoverCard className="h-full rounded-3xl border border-border bg-white p-7 shadow-sm">
              <div className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-7" />
              </div>

              <h3 className="mt-7 text-2xl font-semibold text-primary">
                {item.label}
              </h3>

              <p className="mt-3 whitespace-pre-line text-lg leading-8 text-muted">
                {item.value}
              </p>
            </HoverCard>
          );

          return (
            <StaggerItem key={item.label}>
              {item.href ? (
                <a href={item.href} className="block h-full">
                  {content}
                </a>
              ) : (
                content
              )}
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
