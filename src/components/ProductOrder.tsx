"use client";

import { useState } from "react";
import { naira, whatsappLink } from "@/lib/site";
import { formatDate, todayISO } from "@/lib/dates";
import type { Product } from "@/lib/products";
import { WhatsAppIcon } from "./icons";

const pill = (on: boolean) =>
  `min-h-12 rounded-full border px-5 text-[15px] transition ${
    on ? "border-cocoa bg-cocoa font-semibold text-[#fff7f2]" : "border-rose-line bg-icing font-medium text-cocoa hover:border-cocoa"
  }`;

export default function ProductOrder({ product }: { product: Product }) {
  const options = product.options ?? [];
  const [optionIndex, setOptionIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [mode, setMode] = useState<"Pickup" | "Delivery">("Delivery");
  const [when, setWhen] = useState("");

  const option = options[optionIndex];
  const unit = option ? option.price : product.price;
  const name = option ? `${product.name} (${option.label})` : product.name;
  const message =
    `Hi! I'd like to order: ${name} x ${qty}, for ${mode.toLowerCase()}` +
    (when ? `, on ${formatDate(when)}` : "") +
    `. Is it available?`;
  const href = whatsappLink(message);

  const stepper = (size: "md" | "sm" = "md") => (
    <div className="flex items-center rounded-full border border-rose-line bg-icing">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => setQty((q) => Math.max(1, q - 1))}
        className={`grid place-items-center text-xl text-cocoa ${size === "md" ? "size-12" : "h-[52px] w-11"}`}
      >
        −
      </button>
      <span aria-live="polite" className="min-w-8 text-center text-[17px] font-semibold tabular-nums">
        {qty}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => setQty((q) => Math.min(50, q + 1))}
        className={`grid place-items-center text-xl text-cocoa ${size === "md" ? "size-12" : "h-[52px] w-11"}`}
      >
        +
      </button>
    </div>
  );

  return (
    <>
      <p className="text-2xl font-semibold tabular-nums">
        {naira(unit)}
        {qty > 1 && <span className="ml-2 text-base font-medium text-plum">· {naira(unit * qty)} for {qty}</span>}
      </p>

      {options.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <span className="text-sm font-semibold">{product.optionsLabel ?? "Size"}</span>
          <div className="flex flex-wrap gap-2.5">
            {options.map((op, i) => (
              <button key={op.label} type="button" aria-pressed={i === optionIndex} onClick={() => setOptionIndex(i)} className={pill(i === optionIndex)}>
                {op.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-5">
        <div className="hidden flex-col gap-2.5 md:flex">
          <span className="text-sm font-semibold">Quantity</span>
          {stepper()}
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="text-sm font-semibold">Get it by</span>
          <div className="flex gap-2">
            {(["Pickup", "Delivery"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={m === mode} onClick={() => setMode(m)} className={pill(m === mode)}>
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        When do you need it?
        <input
          type="date"
          min={todayISO()}
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          suppressHydrationWarning
          className="h-12 rounded-xl border border-rose-line bg-icing px-4 text-base font-normal text-cocoa [color-scheme:light] focus:border-cocoa focus:outline-none"
        />
      </label>

      <div className="flex flex-col gap-1.5 rounded-2xl border border-dashed border-[#d98ca0] bg-icing px-4 py-3.5">
        <span className="text-xs font-semibold tracking-[0.08em] text-plum-muted uppercase">Your WhatsApp message</span>
        <span className="text-[15px] leading-normal">{message}</span>
      </div>

      <a
        href={href}
        className="hidden items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-[18px] text-[17px] font-semibold text-white transition hover:brightness-110 md:flex"
      >
        <WhatsAppIcon className="size-[22px]" />
        Order on WhatsApp
      </a>
      <p className="text-sm leading-relaxed text-plum">
        {product.notice} Price and delivery fee are confirmed in chat before you pay.
      </p>

      {/* Phone: quantity + order button pinned to the bottom of the screen */}
      <div data-sticky-order className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2.5 border-t border-rose-line bg-icing px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] md:hidden">
        {stepper("sm")}
        <a href={href} className="flex h-[54px] flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white">
          <WhatsAppIcon />
          Order on WhatsApp
        </a>
      </div>
    </>
  );
}
