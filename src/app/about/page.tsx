import type { Metadata } from "next";
import Image from "next/image";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${site.baker}: Biochemistry graduate, NYSC 2026, and the baker behind ${site.name} in Lagos.`,
};

const timeline = [
  { year: "2020", title: "Off to university", body: "Started four years of Biochemistry at the University of Ekiti." },
  { year: "2024", title: "Graduated", body: "B.Sc. Biochemistry, University of Ekiti." },
  { year: "Oct 2026", title: "NYSC, done", body: "Finished her service year in October." },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-wrap items-center gap-[clamp(28px,5vw,64px)] px-[clamp(16px,4vw,40px)] py-[clamp(20px,4vw,48px)]">
        <div className="flex flex-[1_1_440px] flex-col gap-[22px]">
          <h1 className="text-[clamp(42px,6.5vw,80px)] leading-[0.95] font-extrabold tracking-[-0.03em]">From the lab to the oven.</h1>
          <p className="text-lg leading-relaxed text-plum">
            Hi, I&apos;m {site.baker}. I spent four years studying Biochemistry at the University of Ekiti, and somewhere between the lab reports and the exams, baking became
            the thing I couldn&apos;t stop doing.
          </p>
          <p className="text-lg leading-relaxed text-plum">
            Science taught me that measurements matter and the small details make the result. I bring that to every cake, every tray of small chops and every bottle of
            yoghurt that leaves my kitchen.
          </p>
        </div>
        <div className="flex flex-[1_1_400px] items-end gap-3.5">
          <div className="relative aspect-[3/4] flex-[3_1_0] overflow-hidden rounded-[28px]">
            <Image src="/images/tomi-nysc-seated.jpg" alt={`${site.baker} seated in her NYSC uniform`} fill priority sizes="(max-width: 768px) 60vw, 360px" className="object-cover" />
          </div>
          <div className="relative aspect-[9/16] flex-[2_1_0] overflow-hidden rounded-[22px]">
            <Image src="/images/tomi-nysc-full.jpg" alt={`${site.baker} in full NYSC uniform beside her khaki and cap`} fill sizes="(max-width: 768px) 40vw, 240px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-7 px-[clamp(16px,4vw,40px)] py-[clamp(40px,6vw,72px)]">
        <h2 className="text-[clamp(30px,4vw,44px)] font-extrabold tracking-tight">The journey so far</h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((t) => (
            <li key={t.year} className="flex flex-col gap-2.5 rounded-[20px] bg-icing p-[26px]">
              <span className="font-display text-[32px] leading-none font-extrabold text-berry">{t.year}</span>
              <span className="text-lg font-semibold">{t.title}</span>
              <span className="text-[15px] leading-relaxed text-plum">{t.body}</span>
            </li>
          ))}
          <li className="flex flex-col gap-2.5 rounded-[20px] bg-cocoa p-[26px] text-[#fff7f2]">
            <span className="font-display text-[32px] leading-none font-extrabold text-rose">Now</span>
            <span className="text-lg font-semibold">Our own store, Lagos</span>
            <span className="text-[15px] leading-relaxed text-latte">A real kitchen and counter you can walk into.</span>
          </li>
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-[clamp(16px,4vw,40px)] pb-[clamp(56px,8vw,96px)]">
        <div className="flex flex-wrap items-center gap-[clamp(24px,4vw,48px)] rounded-[28px] bg-butter p-[clamp(20px,4vw,48px)]">
          <div className="relative aspect-[4/3] w-full flex-[1_1_380px] overflow-hidden rounded-[20px]">
            <Image src="/images/bakery-counter.jpg" alt="Cakes on display at the store counter" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="flex flex-[1_1_360px] flex-col gap-3.5">
            <h2 className="text-[clamp(30px,4vw,44px)] font-extrabold tracking-tight">Visit the store</h2>
            <p className="text-[17px] leading-relaxed text-plum">
              {site.address}
              <br />
              {site.hours}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a href={site.mapsUrl} className="rounded-full bg-cocoa px-[22px] py-3.5 font-semibold text-[#fff7f2] transition hover:brightness-125">
                Get directions
              </a>
              <a href={whatsappLink()} className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-[22px] py-3.5 font-semibold text-white transition hover:brightness-110">
                <WhatsAppIcon className="size-[18px]" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
