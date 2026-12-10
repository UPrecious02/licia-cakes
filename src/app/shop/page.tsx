import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description: "Banana bread, cake parfaits, yoghurt, milky chin chin and small chops platters, ready to order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-[clamp(16px,4vw,40px)] pb-[clamp(56px,8vw,96px)]">
      <section className="flex flex-col gap-3.5 pt-[clamp(20px,4vw,48px)]">
        <h1 className="text-[clamp(40px,6vw,72px)] leading-none font-extrabold tracking-[-0.03em]">The shop</h1>
        <p className="max-w-[620px] text-[17px] leading-relaxed text-plum">
          Everyday treats, ready to order. Pick what you want, tap order, and we&apos;ll confirm on WhatsApp. Want something bespoke?{" "}
          <Link href="/custom-orders/" className="font-semibold text-berry underline-offset-4 hover:underline">
            Request a custom order
          </Link>
          .
        </p>
      </section>

      <ShopGrid />

      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-cocoa p-[clamp(28px,4vw,44px)] text-[#fff7f2]">
        <div className="flex flex-[1_1_360px] flex-col gap-2">
          <span className="font-display text-[clamp(24px,3vw,28px)] font-extrabold">Need a celebration cake or food tray?</span>
          <span className="text-latte">Those are made to your brief. Tell us the details and get a quote.</span>
        </div>
        <Link href="/custom-orders/" className="rounded-full bg-rose px-[26px] py-4 font-semibold text-cocoa transition hover:brightness-105">
          Request a custom order
        </Link>
      </div>
    </div>
  );
}
