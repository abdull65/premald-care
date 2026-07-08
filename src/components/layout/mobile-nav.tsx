"use client";

import Link from "next/link";
import { ArrowRight, HeartHandshake, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigation } from "@/src/config/navigation";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Logo } from "./logo";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="grid size-10 place-items-center rounded-full text-primary transition hover:bg-primary/5 lg:hidden">
        <Menu className="size-8" />
        <span className="sr-only">Open navigation menu</span>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex h-dvh w-[88vw] max-w-[380px] flex-col border-l border-border bg-white"
      >
        <div className="flex-1 overflow-y-auto px-2">
          <SheetHeader className="items-start text-left">
            <SheetTitle className="sr-only">Navigation menu</SheetTitle>

            <div className="-ml-2 -mt-2">
              <Logo />
            </div>
          </SheetHeader>

          <nav
            aria-label="Mobile navigation"
            className="mt-5 flex flex-col gap-2"
          >
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={
                    isActive
                      ? "group flex items-center justify-between rounded-full bg-primary px-5 py-4 text-base font-semibold text-white shadow-[0_12px_28px_rgba(16,43,106,0.16)]"
                      : "group flex items-center justify-between rounded-full px-5 py-4 text-base font-semibold text-text transition hover:bg-primary/5 hover:text-primary"
                  }
                >
                  <span>{item.title}</span>

                  <ArrowRight
                    className={
                      isActive
                        ? "size-4 text-gold"
                        : "size-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    }
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-border bg-gradient-to-b from-background to-white px-2 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]">
          <Button
            asChild
            className="mt-6 h-12 w-full rounded-full bg-gold text-primary font-semibold hover:bg-gold/90"
          >
            <Link href="/contact" onClick={() => setOpen(false)}>
              <HeartHandshake className="mr-2 size-5" />
              Book a Free Assessment
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
