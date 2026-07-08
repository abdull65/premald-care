import { LoginForm } from "@/src/features/auth/components/login-form";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense>
      <main className="min-h-screen bg-[#F7F2EA] px-5 py-8">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-black/10 lg:grid-cols-[1fr_0.9fr]">
          <section className="hidden bg-primary p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
                Premald Care Admin
              </p>

              <h1 className="font-heading text-5xl leading-tight tracking-[-0.03em]">
                Calm control for a premium care website.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
                Manage articles, enquiries, gallery updates, vacancies, and
                website settings from one simple dashboard.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.22em] text-gold">
                Built for confidence
              </p>
              <p className="mt-3 text-base leading-7 text-white/75">
                Lightweight, secure, and intentionally designed for daily use.
              </p>
            </div>
          </section>

          <section className="flex items-center justify-center px-6 py-12 sm:px-10">
            <LoginForm />
          </section>
        </div>
      </main>
    </Suspense>
  );
}
