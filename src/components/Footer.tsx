import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-cocoa text-latte">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-10 px-[clamp(16px,4vw,40px)] pt-14 pb-8">
        <div className="flex max-w-sm flex-[1_1_260px] flex-col gap-3">
          <Link href="/" className="font-display text-[26px] font-extrabold text-[#fff7f2]">
            {site.name}
          </Link>
          <p className="text-[15px] leading-relaxed">{site.tagline}</p>
        </div>
        <div className="flex flex-[1_1_200px] flex-col gap-2.5 text-[15px]">
          <span className="font-semibold text-[#fff7f2]">Visit the store</span>
          <span>{site.address}</span>
          <span>{site.hoursShort}</span>
          <a href={site.mapsUrl} className="text-rose underline-offset-4 hover:underline">
            Get directions
          </a>
        </div>
        <div className="flex flex-[1_1_200px] flex-col gap-2.5 text-[15px]">
          <span className="font-semibold text-[#fff7f2]">Order</span>
          <a href={whatsappLink()} className="text-rose underline-offset-4 hover:underline">
            WhatsApp: {site.whatsappDisplay}
          </a>
          <a href={`https://instagram.com/${site.instagram}`} className="text-rose underline-offset-4 hover:underline">
            Instagram: @{site.instagram}
          </a>
          <Link href="/custom-orders/" className="text-rose underline-offset-4 hover:underline">
            Custom orders
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-[#4a2f26] px-[clamp(16px,4vw,40px)] py-6 text-[13px] text-[#bfa79c]">
        © {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  );
}
