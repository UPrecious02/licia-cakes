"use client";

import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const items = ["a celebration cake", "a small chops platter", "some banana bread", "a cake parfait", "some milky chin chin", "creamy yoghurt", "a food tray"];
const occasions = ["a birthday", "a wedding", "an office party", "an anniversary", "no reason at all"];
const whens = ["this Saturday", "next week", "a date I'll share"];

function Choice({ value, onNext, label }: { value: string; onNext: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onNext}
      aria-label={`${label}: ${value}. Tap to change.`}
      className="inline cursor-pointer border-b-[0.07em] border-dashed border-berry px-[0.06em] text-berry transition-colors hover:text-berry-deep"
    >
      {value}
    </button>
  );
}

export default function HeroOrder() {
  const [i, setI] = useState(0);
  const [o, setO] = useState(0);
  const [w, setW] = useState(0);

  const message = `Hi! I'd like ${items[i]} for ${occasions[o]}, ${whens[w]}. Can you help?`;

  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center gap-[clamp(22px,3vw,32px)] px-[clamp(16px,4vw,40px)] pt-[clamp(28px,6vw,88px)] pb-[clamp(28px,4vw,48px)] text-center">
      <h1 className="mx-auto max-w-[1160px] font-display text-[clamp(38px,6.4vw,96px)] leading-[1.06] font-extrabold tracking-[-0.03em]">
        I&apos;d like <Choice label="What you'd like" value={items[i]} onNext={() => setI((i + 1) % items.length)} /> for{" "}
        <span className="whitespace-nowrap">
          <Choice label="Occasion" value={occasions[o]} onNext={() => setO((o + 1) % occasions.length)} />,
        </span>{" "}
        <span className="whitespace-nowrap">
          <Choice label="When" value={whens[w]} onNext={() => setW((w + 1) % whens.length)} />.
        </span>
      </h1>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3.5">
        <a
          href={whatsappLink(message)}
          className="inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-7 py-[18px] text-[17px] font-semibold text-white shadow-[0_8px_20px_rgba(11,122,62,0.25)] transition hover:brightness-110"
        >
          <WhatsAppIcon className="size-[22px]" />
          Send this on WhatsApp
        </a>
        <Link href="/shop/" className="text-base font-semibold text-cocoa underline underline-offset-4">
          or browse the shop
        </Link>
      </div>

      <p className="max-w-[560px] text-[clamp(15px,1.4vw,17px)] leading-relaxed text-plum">
        Tap the pink words to change your order. Custom cakes, small chops and food trays are quoted in chat. Everything is baked to order in Lagos.
      </p>
    </section>
  );
}
