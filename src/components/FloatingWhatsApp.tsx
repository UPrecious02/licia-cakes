"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function FloatingWhatsApp() {
  const pathname = usePathname() ?? "";
  // Product pages have their own pinned order bar on phones
  const onProduct = /^\/shop\/[^/]+\/?$/.test(pathname);

  return (
    <a
      href={whatsappLink()}
      aria-label="Chat on WhatsApp"
      className={`fixed right-4 bottom-4 z-50 size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_28px_rgba(11,122,62,0.35)] transition hover:scale-105 md:right-6 md:bottom-6 md:size-[60px] ${
        onProduct ? "hidden md:grid" : "grid"
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
