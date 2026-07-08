import {
  FadeUp,
  HoverCard,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { whyChoosePremald } from "@/src/config/about";
export function WhyChoosePremald() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <FadeUp>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Why families choose us
          </p>

          <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            Care that gives families confidence.
          </h2>
        </FadeUp>

        <FadeUp transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}>
          <p className="text-lg leading-9 text-muted">
            We combine compassionate support with clear communication, flexible
            care planning, and a deep respect for every person’s independence.
          </p>
        </FadeUp>
      </div>

      <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
        {whyChoosePremald.map((item) => {
          const Icon = item.icon;

          return (
            <StaggerItem key={item.title}>
              <HoverCard className="h-full rounded-3xl bg-primary p-8 text-white shadow-sm">
                <Icon className="size-10 text-gold" />

                <h3 className="mt-8 text-2xl font-semibold">{item.title}</h3>

                <p className="mt-4 text-lg leading-8 text-white/75">
                  {item.text}
                </p>
              </HoverCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}