"use client";

import { useState } from "react";
import { categories, getProductsByCategory, type CategoryId } from "@/lib/products";
import ProductCard from "./ProductCard";

type Filter = "all" | CategoryId;

export default function ShopGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...categories];
  const shown = filter === "all" ? categories : categories.filter((c) => c.id === filter);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2.5 py-5">
        {tabs.map((t) => {
          const on = t.id === filter;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(t.id)}
              className={`min-h-11 rounded-full border px-5 text-[15px] transition ${
                on ? "border-cocoa bg-cocoa font-semibold text-[#fff7f2]" : "border-rose-line bg-icing font-medium text-cocoa hover:border-cocoa"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-12 pt-4">
        {shown.map((c) => (
          <section key={c.id} aria-labelledby={`cat-${c.id}`} className="flex flex-col gap-[18px]">
            <h2 id={`cat-${c.id}`} className="text-[clamp(24px,3vw,30px)] font-extrabold tracking-tight">
              {c.label}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
              {getProductsByCategory(c.id).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
