import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { navigation } from "@/src/config/navigation";
import { siteConfig } from "@/src/config/site";
import { Container } from "./container";
import { Logo } from "./logo";

const services = [
  { title: "Personal Care", href: "/services/personal-care" },
  { title: "Live-in Care", href: "/services/live-in-care" },
  { title: "Dementia Care", href: "/services/dementia-care" },
  { title: "Companionship", href: "/services/companionship" },
];

const legalLinks = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Cookie Policy", href: "/cookie-policy" },
  { title: "Accessibility", href: "/accessibility" },
];

export function Footer() {
  return (
    <footer className="bg-primary pt-20 text-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="inline-flex rounded-3xl bg-white p-4">
              <Logo />
            </div>

            <p className="mt-6 max-w-sm text-lg leading-8 text-white/70">
              Premium care services delivered with compassion, dignity, and
              respect for families across Essex.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Navigation</h3>

            <div className="mt-5 flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-base text-white/70 transition hover:text-gold"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Services</h3>

            <div className="mt-5 flex flex-col gap-3">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="text-base text-white/70 transition hover:text-gold"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Contact</h3>

            <div className="mt-5 space-y-4 text-base text-white/70">
              <p className="flex gap-3">
                <Mail className="mt-1 size-5 shrink-0 text-gold" />
                <span>{siteConfig.email}</span>
              </p>

              <p className="flex gap-3">
                <Phone className="mt-1 size-5 shrink-0 text-gold" />
                <span>{siteConfig.phone}</span>
              </p>

              <p className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-gold" />
                <span>{siteConfig.address || "Essex, United Kingdom"}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 py-7">
          <div className="flex flex-col gap-5 text-sm text-white/50 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {new Date().getFullYear()} Premald Care. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-gold"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
