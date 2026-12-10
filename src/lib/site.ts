// Business details used across the site. Dummy values for now: swap in hers before launch.
export const site = {
  name: "Licia Cakes",
  baker: "Tunmise",
  tagline: "Cakes and pastries, creamy yoghurt, small chops and food trays. Made to order in Lagos.",
  // International format, digits only (no +, spaces or leading 0) for wa.me links
  whatsapp: "2348000000000",
  whatsappDisplay: "+234 800 000 0000",
  instagram: "bloombakes.ng",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Monday to Saturday, 9am to 7pm",
  hoursShort: "Mon–Sat, 9am–7pm",
  mapsUrl: "https://maps.google.com/?q=12+Admiralty+Way+Lekki+Phase+1+Lagos",
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function naira(amount: number) {
  return "₦" + amount.toLocaleString("en-NG");
}
