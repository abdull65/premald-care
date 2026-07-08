import {
  FadeUp,
  HoverCard,
  HoverImage,
  Stagger,
  StaggerItem,
} from "@/src/components/animations";
import { galleryItems } from "@/src/config/gallery";

export function GalleryGrid() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <FadeUp className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Care moments
        </p>

        <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
          People, connection, and everyday support.
        </h2>

        <p className="mt-6 text-lg leading-9 text-muted">
          Our gallery is designed to show the calm, respectful, and reassuring
          atmosphere we aim to bring into every care relationship.
        </p>
      </FadeUp>

      <Stagger className="mt-14 grid auto-rows-[260px] gap-5 md:grid-cols-3">
        {galleryItems.map((item, index) => {
          const featuredClass =
            index === 0 || index === 4 ? "md:col-span-2 md:row-span-2" : "";

          return (
            <StaggerItem key={item.title} className={featuredClass}>
              <HoverCard className="group relative h-full overflow-hidden rounded-[32px] bg-white shadow-sm">
                <HoverImage
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                    {item.category}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold">{item.title}</h3>
                </div>
              </HoverCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
