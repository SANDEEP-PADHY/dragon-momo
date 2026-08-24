"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { Badge } from "@/components/ui/Badge";
import { DragonWatermark, ChineseCloud } from "@/components/ui/DragonMotif";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import { Flame, Sparkles, MapPin, ArrowRight, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Huge subtle dragon watermark in background */}
      <DragonWatermark className="top-1/2 -translate-y-1/2 -right-24 w-[750px] h-[750px] pointer-events-none" opacity={0.06} />

      {/* Decorative Cloud */}
      <div className="absolute top-10 left-8 hidden md:block opacity-40 animate-dragon-float">
        <ChineseCloud className="w-24 h-12 text-[#DC2626]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Massive Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Top Pill Seal */}
            <div className="inline-flex items-center gap-2.5 p-1.5 pr-4 bg-[#FEF2F2] border-2 border-[#121216] rounded-full shadow-[3px_3px_0px_0px_#121216]">
              <ChineseSeal char="龍" size="sm" />
              <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
                Vadodara's Original Momo Cult
              </span>
            </div>

            {/* Massive Display Headline */}
            <div className="space-y-2">
              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#121216] leading-[1.05]">
                Vadodara&apos;s <br />
                <span className="relative inline-block text-white px-3 py-1 my-1 bg-[#DC2626] border-[3px] border-[#121216] rounded-2xl shadow-[5px_5px_0px_0px_#121216] rotate-[-1deg]">
                  Fiery Dragon
                </span> <br />
                of Momos.
              </h1>
            </div>

            {/* Brand Statement */}
            <p className="text-base sm:text-lg lg:text-xl text-[#4B4B58] max-w-xl leading-relaxed font-sans font-medium">
              Legendary fire-roasted scarlet chilli chutney. Steamed perfection in traditional bamboo, and golden-crisp fried favourites. The street-food icon of Subhanpura and Sarabhai Road.
            </p>

            {/* Price & Portion Quick Chip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="px-4 py-2 bg-[#F8F8FA] border-2 border-[#121216] rounded-full text-xs font-display font-bold text-[#121216] shadow-[2px_2px_0px_0px_#121216] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                10-Piece Portions
              </div>
              <div className="px-4 py-2 bg-[#F8F8FA] border-2 border-[#121216] rounded-full text-xs font-display font-bold text-[#DC2626] shadow-[2px_2px_0px_0px_#121216]">
                Pocket Friendly ₹130 – ₹150
              </div>
              <div className="px-4 py-2 bg-[#F8F8FA] border-2 border-[#121216] rounded-full text-xs font-display font-bold text-[#121216] shadow-[2px_2px_0px_0px_#121216] flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]" />
                Iconic Red Chilli Chutney
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                href="/menu"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Explore Menu
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/locations"
                leftIcon={<MapPin className="w-5 h-5 text-[#DC2626]" />}
              >
                Find Our Stores
              </Button>
            </div>
          </div>

          {/* Right Column: Floating Hero Momo Feast Photography & Glass Cards */}
          <div className="lg:col-span-5 relative">
            {/* Main Visual Container with 3px Brutalist Border and Exaggerated Radius */}
            <div className="relative w-full aspect-4/3 sm:aspect-square rounded-[36px] border-[3px] border-[#121216] shadow-[10px_10px_0px_0px_#121216] overflow-hidden bg-[#121216] group">
              <Image
                src="/images/dragon-hero-feast.jpg"
                alt="Dragon Momos Grand Table Feast with Steamed and Fried Momos and Fiery Chutney"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient Vignette overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

              {/* Bottom In-Image Badge */}
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between text-white">
                <div>
                  <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[#DC2626] bg-white px-2 py-0.5 rounded-full">
                    Fresh Daily
                  </span>
                  <div className="text-base font-display font-extrabold mt-1">
                    Signature Steamed & Fried Spread
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-zinc-300">Portion of 10</span>
                  <div className="text-lg font-display font-extrabold text-[#FEE2E2]">
                    From ₹130
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Top-Left Glass Card */}
            <div className="absolute -top-6 -left-4 sm:-left-6 p-3.5 bg-white/90 backdrop-blur-xl border-[2px] border-[#121216] rounded-2xl shadow-[4px_4px_0px_0px_#121216] flex items-center gap-3 animate-dragon-float">
              <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] border border-[#DC2626] flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#DC2626] fill-[#DC2626]" />
              </div>
              <div>
                <div className="text-xs font-display font-extrabold uppercase text-[#121216]">
                  Fiery Red Chutney
                </div>
                <div className="text-[11px] text-[#4B4B58]">Vadodara&apos;s Spiciest Cult</div>
              </div>
            </div>

            {/* Floating Bottom-Right Glass Badge */}
            <div className="absolute -bottom-5 -right-3 sm:-right-6 p-3.5 bg-white/95 backdrop-blur-xl border-[2px] border-[#121216] rounded-2xl shadow-[4px_4px_0px_0px_#DC2626] flex items-center gap-3">
              <ChineseSeal char="辣" size="sm" />
              <div>
                <div className="text-xs font-display font-extrabold uppercase text-[#121216]">
                  2 Outlets Live
                </div>
                <div className="text-[11px] text-zinc-600">Subhanpura & K10 Atlantis</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Order Dialog */}
      <OrderQuickModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </section>
  );
}
