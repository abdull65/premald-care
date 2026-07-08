import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { processSteps } from "@/src/config/services";

export function ServicesProcess() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            How we support you
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            A calm, simple process from first conversation to ongoing care.
          </h2>

          <p className="mt-6 text-lg leading-9 text-muted">
            Choosing care can feel overwhelming. Our process is designed to make
            the next step clear, reassuring, and personal.
          </p>
        </FadeUp>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <StaggerItem key={step.title}>
                <HoverCard className="h-full rounded-3xl border border-border bg-background p-7 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-7" />
                    </div>

                    <span className="font-heading text-5xl text-primary/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-semibold text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-lg leading-8 text-muted">
                    {step.text}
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
