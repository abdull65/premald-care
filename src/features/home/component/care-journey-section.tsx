import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { journeySteps } from "@/src/config/home";

export function CareJourneySection() {
  return (
    <section className="bg-white py-20 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-gold">
            How it works
          </p>

          <h2 className="font-heading text-4xl leading-tight tracking-[-0.02em] text-primary sm:text-5xl lg:text-6xl">
            Getting care should feel simple and reassuring
          </h2>

          <p className="mt-6 text-lg leading-9 text-muted">
            From the first conversation to the start of care, we guide you
            through each step with clarity, patience, and compassion.
          </p>
        </FadeUp>

        <Stagger className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-border md:block" />

          {journeySteps.map((step) => (
            <StaggerItem key={step.step}>
              <HoverCard className="relative h-full rounded-3xl border border-border bg-background p-8 text-center shadow-[0_10px_40px_rgba(16,43,106,0.05)]">
                <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gold text-lg font-semibold text-primary shadow-[0_10px_30px_rgba(216,160,33,0.22)]">
                  {step.step}
                </div>

                <h3 className="mt-7 text-xl font-semibold leading-snug text-primary">
                  {step.title}
                </h3>

                <p className="mx-auto mt-4 max-w-[260px] text-base leading-8 text-muted">
                  {step.text}
                </p>
              </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
