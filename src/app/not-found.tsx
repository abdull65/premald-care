import Link from "next/link";
import { HeartHandshake, Home, Mail } from "lucide-react";

import { Button } from "@/src/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-background px-5 py-24 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-[980px] rounded-[40px] bg-white p-8 text-center shadow-sm sm:p-12 lg:p-16">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-gold/10 text-gold">
          <HeartHandshake className="size-10" />
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Page not found
        </p>

        <h1 className="mx-auto mt-4 max-w-3xl font-heading text-5xl leading-tight text-primary sm:text-6xl lg:text-7xl">
          This page seems to have moved.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-muted">
          The page you are looking for may no longer exist, or the link may be
          incorrect. You can return home or contact our team for support.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            asChild
            className="h-14 rounded-full bg-primary px-8 text-white hover:bg-primary/90"
          >
            <Link href="/">
              <Home className="mr-2 size-5" />
              Return Home
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-14 rounded-full border-primary px-8 text-primary hover:bg-primary hover:text-white"
          >
            <Link href="/contact">
              <Mail className="mr-2 size-5" />
              Contact Us
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
