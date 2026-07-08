"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  Images,
  Mail,
  BriefcaseBusiness,
  Settings,
  User,
  Globe,
} from "lucide-react";

import { cn } from "@/src/lib/utils";

const navigation = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Blog",
    href: "/dashboard/blog",
    icon: Newspaper,
  },
  {
    title: "Gallery",
    href: "/dashboard/gallery",
    icon: Images,
  },
  {
    title: "Enquiries",
    href: "/dashboard/enquiries",
    icon: Mail,
  },
  {
    title: "Careers",
    href: "/dashboard/careers",
    icon: BriefcaseBusiness,
  },
  {
    title: "Website Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    title: "View Website",
    href: "/",
    icon: Globe,
    external: true,
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-2">
      <p className="px-4 pb-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
        Website Management
      </p>

      {navigation.map((item) => {
        const Icon = item.icon;

        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.title}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            className={cn(
              "group flex h-13 items-center gap-4 rounded-2xl px-4 transition-all duration-200",

              isActive
                ? "bg-gold text-primary shadow-lg shadow-gold/25"
                : "text-white/75 hover:bg-white/8 hover:text-white",
            )}
          >
            <Icon
              strokeWidth={1.9}
              className={cn(
                "size-5 transition-transform duration-200 group-hover:scale-105",
                isActive ? "text-primary" : "text-white/70",
              )}
            />

            <span className="text-[15px] font-medium">{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
