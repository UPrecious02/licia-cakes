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

/** Build-your-own platter: a quantity per item, running total, WhatsApp message */
export default function PlatterOrder({ product }: { product: Product }) {
  const items = product.platter ?? [];
  const [counts, setCounts] = useState<number[]>(() => items.map(() => 0));
  const [mode, setMode] = useState<"Pickup" | "Delivery">("Delivery");
  const [when, setWhen] = useState("");

  const change = (i: number, delta: number) =>
    setCounts((c) => c.map((n, j) => (j === i ? Math.min(500, Math.max(0, n + delta)) : n)));

  const chosen = items.map((it, i) => ({ ...it, qty: counts[i] })).filter((it) => it.qty > 0);
  const total = chosen.reduce((sum, it) => sum + it.qty * it.price, 0);
  const empty = chosen.length === 0;

  const message =
    `Hi! I'd like a small chops platter:\n` +
    chosen.map((it) => `- ${it.name} x ${it.qty} (${naira(it.qty * it.price)})`).join("\n") +
    `\nTotal: ${naira(total)}, for ${mode.toLowerCase()}` +
    (when ? `, on ${formatDate(when)}` : "") +
    `. Is it available?`;
  const href = whatsappLink(message);

  return (
    <>
      <div className="flex flex-col gap-2.5">
        <span className="text-sm font-semibold">Build your platter</span>
        <ul className="flex flex-col divide-y divide-rose-line overflow-hidden rounded-2xl border border-rose-line bg-icing">
          {items.map((it, i) => (
            <li key={it.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <div className="flex min-w-0 flex-col">
                <span className="font-medium">{it.name}</span>
                <span className="text-sm text-plum tabular-nums">{naira(it.price)} each</span>
              </div>
              <div className="flex shrink-0 items-center rounded-full border border-rose-line bg-blush/40">
                <button
                  type="button"
                  aria-label={`Fewer ${it.name}`}
                  onClick={() => change(i, -1)}
                  disabled={counts[i] === 0}
                  className="grid size-11 place-items-center text-xl text-cocoa disabled:opacity-35"
                >
                  −
                </button>
                <span aria-live="polite" className="min-w-7 text-center font-semibold tabular-nums">
                  {counts[i]}
                </span>
                <button type="button" aria-label={`More ${it.name}`} onClick={() => change(i, 1)} className="grid size-11 place-items-center text-xl text-cocoa">
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="flex items-baseline justify-between px-1 text-lg font-semibold tabular-nums">
          <span>Platter total</span>
          <span>{naira(total)}</span>
        </p>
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

      {!empty && (
        <div className="flex flex-col gap-1.5 rounded-2xl border border-dashed border-[#d98ca0] bg-icing px-4 py-3.5">
          <span className="text-xs font-semibold tracking-[0.08em] text-plum-muted uppercase">Your WhatsApp message</span>
          <span className="text-[15px] leading-normal whitespace-pre-line">{message}</span>
        </div>
      )}

      {empty ? (
        <p className="hidden rounded-full border border-dashed border-rose-line px-6 py-[18px] text-center font-medium text-plum md:block">
          Add at least one item to order
        </p>
      ) : (
        <a
          href={href}
          className="hidden items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-[18px] text-[17px] font-semibold text-white transition hover:brightness-110 md:flex"
        >
          <WhatsAppIcon className="size-[22px]" />
          Order platter on WhatsApp
        </a>
      )}
      <p className="text-sm leading-relaxed text-plum">{product.notice} Delivery fee is confirmed in chat before you pay.</p>

      {/* Phone: total + order button pinned to the bottom of the screen */}
      <div
        data-sticky-order
        className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t border-rose-line bg-icing px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="flex flex-col leading-tight">
          <span className="text-xs text-plum">Total</span>
          <span className="text-lg font-semibold tabular-nums">{naira(total)}</span>
        </div>
        {empty ? (
          <span className="flex h-[54px] flex-1 items-center justify-center rounded-full border border-dashed border-rose-line text-[15px] font-medium text-plum">
            Add items to order
          </span>
        ) : (
          <a href={href} className="flex h-[54px] flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white">
            <WhatsAppIcon />
            Order on WhatsApp
          </a>
        )}
      </div>
    </>
  );
}
