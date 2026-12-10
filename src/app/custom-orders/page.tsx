import type { Metadata } from "next";
import Image from "next/image";
import CustomOrderForm from "@/components/CustomOrderForm";

export const metadata: Metadata = {
  title: "Custom orders",
  description: "Custom celebration cakes, small chops for events and food trays in Lagos. Send your brief and get a quote on WhatsApp.",
};

const kinds = [
  { title: "Celebration cakes", body: "Birthdays, weddings, anniversaries. Any tier, flavour or theme.", src: "/images/birthday-cake.jpg", alt: "Pink birthday cake" },
  { title: "Small chops for events", body: "Puff-puff, samosa, spring rolls, chicken and more, packed per guest.", src: "/images/products/small-chops-box.jpg", alt: "Small chops platter in a box" },
  { title: "Food trays & gift boxes", body: "Surprise trays for birthdays, Val's, Christmas and office gifting.", src: "/images/products/small-chops-bowl.jpg", alt: "Small chops with peppered chicken" },
];

const gallery = [
  { src: "/images/wedding-cake.jpg", alt: "Three-tier white wedding cake" },
  { src: "/images/first-birthday-cake.jpg", alt: "First birthday cake with rosettes" },
  { src: "/images/heart-cake-box.jpg", alt: "Pink heart cake in a box" },
  { src: "/images/wedding-cake-reception.jpg", alt: "Tiered wedding cake at a reception" },
  { src: "/images/pink-birthday-cake.jpg", alt: "Pink and white birthday cake" },
];

const faqs = [
  { q: "How early should I order?", a: "Five days for celebration cakes, three for small chops and food trays. Rush orders depend on the week." },
  { q: "Is there a deposit?", a: "70% to lock in your date, paid by transfer once the quote is agreed. The rest before delivery." },
  { q: "Do you deliver?", a: "Yes, across Lagos. Fee depends on area, or pick up from the store." },
];

export default function CustomOrdersPage() {
  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-[clamp(16px,4vw,40px)] pt-[clamp(20px,4vw,48px)] pb-[clamp(24px,4vw,48px)]">
        <h1 className="max-w-[900px] text-[clamp(40px,6.5vw,80px)] leading-[0.98] font-extrabold tracking-[-0.03em]">
          Custom cakes, small chops &amp; food trays.
        </h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-plum">
          Every custom order is quoted on its own. Fill the short form below and it opens WhatsApp with your request ready to send. Attach inspiration photos in the chat.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-[clamp(16px,4vw,40px)] pb-12 md:grid-cols-3">
        {kinds.map((k) => (
          <article key={k.title} className="overflow-hidden rounded-[22px] bg-icing">
            <div className="relative aspect-[4/3]">
              <Image src={k.src} alt={k.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-1.5 px-[22px] pt-5 pb-6">
              <h2 className="font-sans text-[19px] font-semibold">{k.title}</h2>
              <p className="text-[15px] leading-relaxed text-plum">{k.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section id="request" className="bg-cocoa">
        <CustomOrderForm />
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-[clamp(16px,4vw,40px)] py-[clamp(48px,7vw,88px)]">
        <h2 className="text-[clamp(30px,4vw,44px)] font-extrabold tracking-tight">Past custom orders</h2>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {gallery.map((g) => (
            <div key={g.src} className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-[clamp(16px,4vw,40px)] pb-[clamp(56px,8vw,96px)] md:grid-cols-3">
        {faqs.map((f) => (
          <div key={f.q} className="flex flex-col gap-2 border-t-2 border-cocoa pt-4">
            <h3 className="font-sans text-[17px] font-semibold">{f.q}</h3>
            <p className="text-[15px] leading-relaxed text-plum">{f.a}</p>
          </div>
        ))}
      </section>
    </>
  );
}
