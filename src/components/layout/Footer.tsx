import React from "react";
import Link from "next/link";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { DragonWatermark } from "@/components/ui/DragonMotif";
import { MapPin, Clock, Wifi, SmartphoneNfc, Bike, ShieldCheck, Heart, ArrowUpRight } from "lucide-react";
import { STORES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative bg-[#121216] text-white border-t-[3px] border-[#121216] pt-16 pb-28 lg:pb-16 overflow-hidden select-none">
      {/* Background Watermark */}
      <DragonWatermark className="top-0 right-0 w-96 h-96 -translate-y-12 translate-x-12" opacity={0.06} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-zinc-800">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <ChineseSeal char="龍" size="md" />
              <div>
                <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                  DRAGON<span className="text-[#DC2626]">MOMOS</span>
                </span>
                <div className="text-xs font-display font-bold text-[#DC2626] uppercase tracking-widest">
                  Vadodara's Fiery Street Food Icon
                </div>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-md font-sans">
              Born on the energetic streets of Vadodara. Famous for handcrafted 10-piece momo portions (₹130–₹150) paired with our legendary fiery red chilli chutney.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs rounded-full">
                <Wifi className="w-3.5 h-3.5 text-[#DC2626]" /> Free High-Speed WiFi
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs rounded-full">
                <SmartphoneNfc className="w-3.5 h-3.5 text-[#DC2626]" /> NFC & UPI Accepted
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs rounded-full">
                <Bike className="w-3.5 h-3.5 text-[#DC2626]" /> Swiggy Partner
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white border-l-2 border-[#DC2626] pl-2.5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <Link href="/" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group">
                  <span>Home Flagship</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#DC2626] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group">
                  <span>The Legends Menu</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#DC2626] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group">
                  <span>Both Vadodara Outlets</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#DC2626] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group">
                  <span>Brand Lore & Philosophy</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#DC2626] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group">
                  <span>Visual Masonry Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#DC2626] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group">
                  <span>Contact & Store Locator</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#DC2626] transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Both Outlets Quick Info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white border-l-2 border-[#DC2626] pl-2.5">
              Vadodara Outlets
            </h4>

            <div className="space-y-3">
              {STORES.map((store) => (
                <div key={store.id} className="p-3.5 bg-zinc-900/80 border border-zinc-800 rounded-2xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-xs text-white uppercase">{store.name}</span>
                    <span className="text-[10px] font-bold text-[#DC2626] uppercase">{store.area}</span>
                  </div>
                  <div className="text-xs text-zinc-400 flex items-start gap-1.5 font-sans">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </div>
                  <div className="text-[11px] text-zinc-500 flex items-center gap-1.5 font-sans">
                    <Clock className="w-3 h-3 text-zinc-400" />
                    <span>{store.hours}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-sans">
          <div>
            © {new Date().getFullYear()} Dragon Momos Vadodara. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]" />
            <span>for Vadodara Momo Lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
