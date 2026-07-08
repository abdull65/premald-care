"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "@/src/config/navigation";
import { Button } from "../ui/button";
import { Container } from "./container";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
      <Container>
        <div className="flex h-16 items-center justify-between rounded-full border border-border/70 bg-white/90 px-4 shadow-[0_14px_40px_rgba(16,43,106,0.08)] backdrop-blur-xl sm:h-[72px] sm:px-5 lg:h-20 lg:px-7">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "rounded-full bg-primary px-4 py-2 text-base font-medium text-white transition"
                      : "rounded-full px-4 py-2 text-base font-medium text-muted transition duration-200 hover:bg-primary/5 hover:text-primary"
                  }
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              asChild
              variant="ghost"
              className="rounded-full px-5 text-base text-primary hover:bg-primary/5 hover:text-primary"
            >
              <Link href="/contact">Speak With Us</Link>
            </Button>

            <Button
              asChild
              className="h-12 rounded-full bg-primary px-6 text-base text-white shadow-[0_10px_24px_rgba(16,43,106,0.18)] hover:bg-primary/90"
            >
              <Link href="/contact">Book Assessment</Link>
            </Button>
          </div>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
