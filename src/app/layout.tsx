import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  // Netlify sets URL at build time; used for share-preview image links
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: {
    default: `${site.name} | Cakes, small chops & food trays in Lagos`,
    template: `%s | ${site.name}`,
  },
  description: `Custom celebration cakes, small chops platters, banana bread, cake parfaits, milky chin chin and yoghurt, made to order in Lagos. Order on WhatsApp.`,
  openGraph: {
    title: site.name,
    description: site.tagline,
    images: ["/images/birthday-cake.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8d7de",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh" suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
