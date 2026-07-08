import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { values } from "@/src/config/about";

export function MissionValues() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Mission, vision & values
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            The principles behind every care visit.
          </h2>
        </FadeUp>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <StaggerItem key={item.title}>
                <HoverCard className="h-full rounded-3xl border border-border bg-background p-8 shadow-sm">
                  <div className="grid size-16 place-items-center rounded-full bg-gold/10 text-gold">
                    <Icon className="size-8" />
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-primary">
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
