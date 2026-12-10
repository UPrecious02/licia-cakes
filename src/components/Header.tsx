"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";

const nav = [
  { href: "/shop/", label: "Shop" },
  { href: "/custom-orders/", label: "Custom orders" },
  { href: "/about/", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="relative z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-[clamp(16px,4vw,40px)] py-4 md:py-5">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl font-extrabold tracking-tight text-cocoa md:text-[26px]">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={isActive(item.href) ? "font-semibold text-berry" : "text-cocoa hover:text-berry"}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-[18px]" />
            Chat on WhatsApp
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full text-cocoa md:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full mx-3 flex flex-col gap-1 rounded-3xl bg-icing p-3 shadow-[0_18px_40px_rgba(42,23,18,0.18)] md:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`rounded-2xl px-4 py-3.5 text-lg font-medium ${isActive(item.href) ? "bg-blush text-berry" : "text-cocoa"}`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-4 font-semibold text-white"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
