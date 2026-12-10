import Image from "next/image";
import Link from "next/link";
import HeroOrder from "@/components/HeroOrder";
import PhotoCarousel from "@/components/PhotoCarousel";
import ProductCard from "@/components/ProductCard";
import { featuredSlugs, getProduct } from "@/lib/products";
import { site } from "@/lib/site";

const slides = [
  { src: "/images/products/cake-parfait.jpg", alt: "Cake parfaits stacked in front of the store sign" },
  { src: "/images/products/yoghurt-strawberry.jpg", alt: "Two bottles of strawberry yoghurt" },
  { src: "/images/products/small-chops-bowl.jpg", alt: "Puff-puff, samosa and peppered chicken" },
  { src: "/images/birthday-cake.jpg", alt: "Pink birthday cake" },
  { src: "/images/products/banana-bread-trays.jpg", alt: "Trays of banana bread with different toppings" },
  { src: "/images/products/yoghurt-vanilla.jpg", alt: "Two bottles of vanilla yoghurt" },
  { src: "/images/products/small-chops-box.jpg", alt: "Small chops platter in a box" },
  { src: "/images/products/chin-chin.jpg", alt: "Pouch of milky chin chin" },
  { src: "/images/wedding-cake.jpg", alt: "Three-tier wedding cake" },
  { src: "/images/products/banana-bread-pack.jpg", alt: "Pack of four banana breads" },
];

const chips = [
  { href: "/custom-orders/", label: "Celebration cakes" },
  { href: "/shop/small-chops-platter/", label: "Small chops platter" },
  { href: "/shop/banana-bread/", label: "Banana bread" },
  { href: "/shop/cake-parfait/", label: "Cake parfait" },
  { href: "/shop/yoghurt/", label: "Yoghurt" },
  { href: "/shop/milky-chin-chin/", label: "Chin chin" },
];

const steps = [
  { title: "Pick or describe", body: "Choose from the shop, or tell us what you have in mind." },
  { title: "Tap “Order on WhatsApp”", body: "Your order is typed out for you. Just hit send." },
  { title: "Confirm and enjoy", body: "We confirm price and date, then you pick up or we deliver." },
];

export default function Home() {
  const featured = featuredSlugs.map(getProduct).filter((p) => p !== undefined);

  return (
    <>
      <HeroOrder />

      {/* Photo loop over the pink-to-cocoa fade */}
      <section className="bg-[linear-gradient(to_bottom,transparent_43%,var(--color-cocoa)_57%)]">
        <PhotoCarousel slides={slides} />
        <div className="mx-auto max-w-7xl px-[clamp(16px,4vw,40px)] pt-[clamp(20px,3vw,32px)] pb-[clamp(48px,6vw,72px)]">
          <nav aria-label="Categories" className="flex flex-wrap justify-center gap-2.5">
            {chips.map((c) => (
              <Link
                key={c.label}
                href={c.href}
                className="rounded-full border border-[#6b4a40] px-5 py-3 text-[15px] font-medium text-icing transition hover:border-rose hover:text-rose"
              >
                {c.label}
              </Link>
            ))}
            <Link href="/custom-orders/" className="rounded-full bg-rose px-5 py-3 text-[15px] font-semibold text-cocoa transition hover:brightness-105">
              Food trays (custom)
            </Link>
          </nav>
        </div>
      </section>

      {/* Ready to order */}
      <section className="mx-auto flex max-w-7xl flex-col gap-7 px-[clamp(16px,4vw,40px)] py-[clamp(48px,6vw,80px)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold tracking-tight">Ready to order</h2>
          <Link href="/shop/" className="text-[15px] font-semibold text-berry hover:text-berry-deep">
            See the full shop →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Custom orders band */}
      <section className="bg-cocoa text-[#fff7f2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-[clamp(28px,5vw,64px)] px-[clamp(16px,4vw,40px)] py-[clamp(56px,7vw,96px)]">
          <div className="flex flex-[1_1_420px] flex-col gap-5">
            <h2 className="text-[clamp(34px,5vw,60px)] leading-none font-extrabold tracking-tight">Tell us the occasion. We&apos;ll bake the rest.</h2>
            <p className="text-[17px] leading-relaxed text-latte">
              Birthdays, weddings, office events, owambe. Send the theme, guest count and date, and get a quote on WhatsApp.
            </p>
            <div>
              <Link href="/custom-orders/" className="inline-block rounded-full bg-rose px-[26px] py-4 font-semibold text-cocoa transition hover:brightness-105">
                Start a custom request
              </Link>
            </div>
          </div>
          <div className="grid flex-[1_1_420px] grid-cols-2 gap-3.5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[18px]">
              <Image src="/images/first-birthday-cake.jpg" alt="First birthday cake with rosettes" fill sizes="(max-width: 768px) 50vw, 300px" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[18px]">
              <Image src="/images/products/small-chops-box.jpg" alt="Small chops platter in a box" fill sizes="(max-width: 768px) 50vw, 300px" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* How ordering works */}
      <section className="mx-auto flex max-w-7xl flex-col gap-7 px-[clamp(16px,4vw,40px)] py-[clamp(56px,7vw,96px)]">
        <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold tracking-tight">Ordering is a chat away</h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2.5 rounded-[20px] bg-icing p-7">
              <span className="font-display text-[40px] leading-none font-extrabold text-berry">{i + 1}</span>
              <span className="text-lg font-semibold">{s.title}</span>
              <span className="text-[15px] leading-relaxed text-plum">{s.body}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Meet the baker */}
      <section className="mx-auto max-w-7xl px-[clamp(16px,4vw,40px)] pb-[clamp(56px,7vw,96px)]">
        <div className="flex flex-wrap overflow-hidden rounded-[28px] bg-butter">
          <div className="relative min-h-[360px] flex-[1_1_320px] md:min-h-[440px]">
            <Image
              src="/images/tomi-portrait.jpg"
              alt={`${site.baker}, the baker, smiling in her NYSC jacket`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%]"
            />
          </div>
          <div className="flex flex-[1_1_420px] flex-col justify-center gap-[18px] p-[clamp(28px,5vw,56px)]">
            <h2 className="text-[clamp(30px,4vw,44px)] leading-[1.05] font-extrabold tracking-tight">A biochemist who bakes.</h2>
            <p className="text-[17px] leading-relaxed text-plum">
              Four years of Biochemistry at the University of Ekiti taught her precision. Now she puts it into every bake from her new store in Lagos.
            </p>
            <div>
              <Link href="/about/" className="font-semibold text-berry hover:text-berry-deep">
                Read her story →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
