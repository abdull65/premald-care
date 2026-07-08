import { FadeUp } from "@/src/components/animations";

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}

export function LegalLayout({
  eyebrow,
  title,
  intro,
  children,
}: LegalLayoutProps) {
  return (
    <main className="overflow-hidden bg-background pt-28 lg:pt-36">
      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <FadeUp className="rounded-[40px] bg-white p-8 shadow-sm sm:p-12 lg:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            {eyebrow}
          </p>

          <h1 className="mt-5 max-w-4xl font-heading text-5xl leading-tight text-primary sm:text-6xl lg:text-7xl">
            {title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-9 text-muted">{intro}</p>
        </FadeUp>

        <FadeUp
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-14 max-w-4xl rounded-[40px] bg-white p-8 shadow-sm sm:p-12 "
        >
          <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-primary prose-p:leading-9 prose-p:text-muted prose-li:leading-8 prose-li:text-muted">
            {children}
          </div>
        </FadeUp>
      </section>
    </main>
  );
}
