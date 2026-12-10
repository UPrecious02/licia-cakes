"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const types = ["Celebration cake", "Small chops", "Food tray", "Something else"];

const inputClass =
  "h-12 rounded-xl border border-[#5b463d] bg-cocoa-soft px-3.5 text-base font-normal text-[#fff7f2] placeholder:text-[#bfa79c] focus:border-rose focus:outline-none";

// Today as YYYY-MM-DD in the visitor's local time, used to stop past dates being picked
function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// "2026-12-21" -> "Mon 21 Dec 2026"
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export default function CustomOrderForm() {
  const [type, setType] = useState(types[0]);
  const [f, setF] = useState({ occasion: "", date: "", guests: "", area: "", notes: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const lines = [`Hi! I'd like a quote for: ${type}`];
  if (f.occasion.trim()) lines.push(`Occasion: ${f.occasion.trim()}`);
  if (f.date) lines.push(`Date: ${formatDate(f.date)}`);
  if (f.guests.trim()) lines.push(`Guests/size: ${f.guests.trim()}`);
  if (f.area.trim()) lines.push(`Area: ${f.area.trim()}`);
  if (f.notes.trim()) lines.push(`Details: ${f.notes.trim()}`);
  const message = lines.join("\n");

  return (
    <div className="mx-auto flex max-w-7xl flex-wrap gap-[clamp(28px,5vw,64px)] px-[clamp(16px,4vw,40px)] py-[clamp(48px,7vw,88px)]">
      <div className="flex flex-[1_1_340px] flex-col gap-4">
        <h2 className="text-[clamp(32px,4.5vw,52px)] leading-none font-extrabold tracking-tight text-[#fff7f2]">Request a quote</h2>
        <p className="leading-relaxed text-latte">Takes a minute. No payment on the site: we reply on WhatsApp with the price and next steps.</p>
        <div className="mt-2 flex flex-col gap-1.5 rounded-2xl bg-cocoa-soft px-[18px] py-4">
          <span className="text-xs font-semibold tracking-[0.08em] text-rose uppercase">Message preview</span>
          <span className="text-[15px] leading-relaxed whitespace-pre-line text-[#fff7f2]">{message}</span>
        </div>
      </div>

      <form
        className="grid min-w-0 flex-[1_1_520px] grid-cols-1 gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(whatsappLink(message), "_blank", "noopener");
        }}
      >
        <fieldset className="flex flex-col gap-2.5 sm:col-span-2">
          <legend className="mb-2.5 text-sm font-semibold text-[#fff7f2]">What do you need?</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === type}
                onClick={() => setType(t)}
                className={`min-h-11 rounded-full border px-[18px] text-[15px] transition ${
                  t === type ? "border-rose bg-rose font-semibold text-cocoa" : "border-[#7a5e52] font-medium text-[#fff7f2] hover:border-rose"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-2 text-sm font-semibold text-[#fff7f2]">
          Occasion
          <input className={inputClass} placeholder="e.g. 30th birthday" value={f.occasion} onChange={set("occasion")} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#fff7f2]">
          Date needed
          <input
            type="date"
            className={`${inputClass} [color-scheme:dark]`}
            min={todayISO()}
            value={f.date}
            onChange={set("date")}
            suppressHydrationWarning
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#fff7f2]">
          Guests / size
          <input className={inputClass} placeholder="e.g. 50 guests, 2 tiers" value={f.guests} onChange={set("guests")} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#fff7f2]">
          Delivery area
          <input className={inputClass} placeholder="e.g. Ikeja, or pickup" value={f.area} onChange={set("area")} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#fff7f2] sm:col-span-2">
          Theme, colours, flavour, budget
          <textarea
            rows={4}
            className={`${inputClass} h-auto resize-y py-3`}
            placeholder="Pink and gold, vanilla with strawberry filling, budget around ₦…"
            value={f.notes}
            onChange={set("notes")}
          />
        </label>
        <button
          type="submit"
          className="flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-[18px] text-[17px] font-semibold text-white transition hover:brightness-110 sm:col-span-2"
        >
          <WhatsAppIcon className="size-[22px]" />
          Send request on WhatsApp
        </button>
      </form>
    </div>
  );
}
