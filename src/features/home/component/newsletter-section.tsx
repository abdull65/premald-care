import { Button } from "@/src/components/ui/button";

export function NewsletterSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 py-16 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
        <div>
          <h2 className="font-heading text-4xl text-primary sm:text-5xl">
            Stay Updated
          </h2>

          <p className="mt-3 max-w-lg text-muted">
            Sign up to receive helpful tips, news and updates.
          </p>

          <form className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="h-12 flex-1 rounded-[14px] border border-border bg-white px-4 text-sm outline-none transition focus:border-primary"
            />

            <Button className="h-12 rounded-[14px] bg-primary px-8 text-white hover:bg-primary/90">
              Subscribe
            </Button>
          </form>
        </div>

        <img
          src="/images/hero/newsletter.jpg"
          alt="A Premald carer assisting an elderly client"
          className="h-[260px] w-full rounded-[28px] object-cover"
        />
      </div>
    </section>
  );
}
