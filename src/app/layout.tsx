import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileDock from "@/components/layout/MobileDock";
import DeliveryStrip from "@/components/layout/DeliveryStrip";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#DC2626",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dragonmomos.in"),
  title: "Dragon Momos Vadodara | Fiery Street Food & Steamed Legends",
  description:
    "Vadodara's iconic fiery momos brand. Famous red chilli chutney, 10-piece portions (₹130–₹150), outdoor seating at Subhanpura Mamu Lama and all-day dining at K10 Atlantis Complex.",
  keywords: [
    "Dragon Momos",
    "Dragon Momos Vadodara",
    "Momos in Vadodara",
    "Subhanpura momos",
    "K10 Atlantis momos",
    "Fiery red chilli chutney",
    "Chicken steamed momos",
    "Paneer fried momos",
    "Veg steamed momos",
    "Mamu Lama momos",
  ],
  authors: [{ name: "Dragon Momos Vadodara" }],
  openGraph: {
    title: "Dragon Momos Vadodara | The Fiery Legend of Momos",
    description:
      "Taste the iconic fiery red chilli chutney, chicken steamed, paneer fried & veg momos at Subhanpura & K10 Atlantis, Vadodara.",
    url: "https://dragonmomos.in",
    siteName: "Dragon Momos",
    images: [
      {
        url: "/images/dragon-hero-feast.jpg",
        width: 1200,
        height: 630,
        alt: "Dragon Momos Feast with Steamed and Fried Momos and Fiery Chutney",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dragon Momos Vadodara | Fiery Street Food Icon",
    description:
      "Legendary 10-piece momo portions with signature fiery red chilli chutney in Vadodara.",
    images: ["/images/dragon-hero-feast.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#121216] font-sans antialiased relative selection:bg-[#DC2626] selection:text-white">
        {/* Top Swiggy delivery announcement strip */}
        <DeliveryStrip />

        {/* Sticky Glass Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1 w-full">{children}</main>

        {/* Global Footer */}
        <Footer />

        {/* Mobile Neo-Brutalist Bottom Dock */}
        <MobileDock />
      </body>
    </html>
  );
}
