import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { philosophySteps } from "@/src/config/about";

export function CarePhilosophy() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Our care philosophy
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            Thoughtful care starts with understanding.
          </h2>

          <p className="mt-6 text-lg leading-9 text-muted">
            Every care relationship begins with listening. We take time to
            understand the person, then shape support around what matters most
            to them.
          </p>
        </FadeUp>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {philosophySteps.map((item) => {
            const Icon = item.icon;

            return (
              <StaggerItem key={item.title}>
                <HoverCard className="h-full rounded-3xl border border-border bg-background p-7 shadow-sm">
                  <div className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-7" />
                  </div>

                  <h3 className="mt-7 text-2xl font-semibold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-lg leading-8 text-muted">
                    {item.text}
                  </p>
                </HoverCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
