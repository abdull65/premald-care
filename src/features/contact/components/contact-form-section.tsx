import { FadeUp } from "@/src/components/animations";
import { Button } from "@/src/components/ui/button";

export function ContactFormSection() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-12 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-20">
      <FadeUp>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Send a message
        </p>

        <h2 className="mt-4 font-heading text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
          Tell us how we can help.
        </h2>

        <p className="mt-6 text-lg leading-9 text-muted">
          You do not need to have everything figured out. Share a few details,
          and we will get back to you with guidance on the most suitable next
          step.
        </p>
      </FadeUp>

      <FadeUp transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}>
        <form className="rounded-[40px] border border-border bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div>
            <h3 className="font-heading text-3xl text-primary">
              Care Enquiry Form
            </h3>

            <p className="mt-3 text-lg leading-8 text-muted">
              All fields are required.
            </p>
          </div>

          <div className="mt-8 grid gap-5">
            <input
              type="text"
              placeholder="Your name"
              className="h-14 w-full rounded-2xl border border-border bg-white px-5 text-base outline-none transition placeholder:text-muted/70 focus:border-primary"
            />

            <input
              type="tel"
              placeholder="Phone number"
              className="h-14 w-full rounded-2xl border border-border bg-white px-5 text-base outline-none transition placeholder:text-muted/70 focus:border-primary"
            />

            <input
              type="email"
              placeholder="Email address"
              className="h-14 w-full rounded-2xl border border-border bg-white px-5 text-base outline-none transition placeholder:text-muted/70 focus:border-primary"
            />

            <select
              defaultValue=""
              className="h-14 w-full rounded-2xl border border-border bg-white px-5 text-base text-muted outline-none transition focus:border-primary"
            >
              <option value="" disabled>
                What are you enquiring about?
              </option>
              <option>Personal care</option>
              <option>Live-in care</option>
              <option>Dementia care</option>
              <option>Companionship</option>
              <option>Not sure yet</option>
            </select>

            <textarea
              placeholder="How can we help?"
              rows={6}
              className="w-full resize-none rounded-2xl border border-border bg-white px-5 py-4 text-base outline-none transition placeholder:text-muted/70 focus:border-primary"
            />

            <Button className="h-14 w-full rounded-full bg-primary text-base text-white hover:bg-primary/90">
              Send Message
            </Button>
          </div>
        </form>
      </FadeUp>
    </section>
  );
}
