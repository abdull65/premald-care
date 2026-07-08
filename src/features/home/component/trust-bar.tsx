import { FadeUp } from "@/src/components/animations";
import { trustItems } from "@/src/config/home";

export function TrustBar() {
  return (
    <section className="bg-primary py-10 text-white lg:py-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <FadeUp className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group flex items-start gap-5 ${
                  index !== trustItems.length - 1
                    ? "lg:border-r lg:border-white/10 lg:pr-8"
                    : ""
                }`}
              >
                <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold transition group-hover:scale-105">
                  <Icon className="size-7" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold leading-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-base leading-7 text-white/75">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </FadeUp>
      </div>
    </section>
  );
}
