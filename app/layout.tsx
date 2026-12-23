import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Top Tiny Garage | Small Cars. Big Dreams.",
  description: "Shop and discover Hot Wheels and diecast cars at Top Tiny Garage in Bengaluru, India. Browse the collection, see prices and enquire directly with Manish on WhatsApp.",
  keywords: ["Top Tiny Garage", "diecast cars India", "Hot Wheels Bengaluru", "Hot Wheels India", "1:64 scale cars", "diecast collection Bengaluru"],
  robots: { index: true, follow: true },
  applicationName: "Top Tiny Garage",
  openGraph: {
    title: "Top Tiny Garage | Diecast Cars & Hot Wheels in India",
    description: "Browse diecast cars, check prices and enquire directly with Manish.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
