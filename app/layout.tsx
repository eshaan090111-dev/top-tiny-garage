import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://" + "top-tiny-garage.vercel.app"),
  title: "Top Tiny Garage | Small Cars. Big Dreams.",
  description:
    "Discover Hot Wheels and diecast cars at Top Tiny Garage in Bengaluru, India. Explore our collection, view prices and enquire directly on WhatsApp.",
  keywords: [
    "Top Tiny Garage",
    "diecast cars India",
    "Hot Wheels Bengaluru",
    "Hot Wheels India",
    "1:64 scale cars",
    "diecast collection Bengaluru",
  ],
  applicationName: "Top Tiny Garage",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Top Tiny Garage | Diecast Cars & Hot Wheels in India",
    description:
      "Explore diecast cars, discover the collection and enquire directly on WhatsApp.",
    siteName: "Top Tiny Garage",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/ttg-svj-hero.jpg",
        width: 1200,
        height: 1200,
        alt: "Top Tiny Garage diecast car collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top Tiny Garage | Small Cars. Big Dreams.",
    description:
      "Discover Hot Wheels and diecast cars at Top Tiny Garage.",
    images: ["/ttg-svj-hero.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
