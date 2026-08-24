"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { Badge } from "@/components/ui/Badge";
import { SpiceMeter } from "@/components/ui/SpiceMeter";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import { Flame, Sparkles, Droplets, ShieldAlert, ArrowRight } from "lucide-react";

export default function FieryChutneySection() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  return (
    <section className="relative py-20 lg:py-28 bg-[#121216] text-white border-b-[3px] border-[#121216] overflow-hidden">
      {/* Dramatic crimson background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#DC2626]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Massive Editorial Typography & Flavor Story */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-zinc-900 border-2 border-[#DC2626] rounded-full shadow-[3px_3px_0px_0px_#DC2626]">
              <ChineseSeal char="辣" size="sm" />
              <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
                The Iconic Soul of Dragon Momos
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.05]">
                THE FIERY <br />
                <span className="text-[#DC2626] drop-shadow-[0_0_25px_rgba(220,38,38,0.6)]">
                  CHUTNEY.
                </span>
              </h2>
              <div className="text-lg font-display font-bold text-zinc-400 uppercase tracking-widest">
                Vadodara&apos;s Most Addictive Scarlet Heat
              </div>
            </div>

            <p className="text-base sm:text-lg text-zinc-300 font-sans leading-relaxed">
              Every city has its momos, but Vadodara bows to the Dragon Chutney. A relentless, slow-simmered blend of roasted red chillies, golden crushed garlic, and aromatic spices that delivers an explosive umami kick.
            </p>

            {/* Flavor Pillars Bento Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-zinc-900/90 border-2 border-zinc-800 rounded-2xl space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-display font-extrabold text-[#DC2626] uppercase">
                  <Flame className="w-4 h-4" /> 100% Sun-Dried
                </div>
                <div className="text-xs text-zinc-400">Selected mountain red chillies with natural oil extraction.</div>
              </div>

              <div className="p-4 bg-zinc-900/90 border-2 border-zinc-800 rounded-2xl space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-display font-extrabold text-[#DC2626] uppercase">
                  <Droplets className="w-4 h-4" /> Roasted Garlic Infusion
                </div>
                <div className="text-xs text-zinc-400">Savory umami punch that coats every tender dumpling.</div>
              </div>
            </div>

            {/* Spice Warning Meter */}
            <div className="p-4 bg-[#991B1B]/30 border-2 border-[#DC2626] rounded-2xl flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-xs font-display font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-[#DC2626]" /> Official Heat Index
                </div>
                <div className="text-xs text-zinc-400">Extreme Dragon Fire (5 / 5)</div>
              </div>
              <SpiceMeter level={5} showLabel={false} />
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setIsOrderOpen(true)}
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Experience the Heat
              </Button>
            </div>
          </div>

          {/* Right Column: Close-up Cinematic Chutney Visual & Floating Glass Annotations */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-square rounded-[36px] border-[3px] border-[#DC2626] shadow-[10px_10px_0px_0px_#DC2626] overflow-hidden bg-black group">
              <Image
                src="/images/fiery-chutney.jpg"
                alt="Iconic Fiery Red Chilli Chutney dripping with chilli oil and crushed flakes"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Red glow gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Floating Bottom Card inside image */}
              <div className="absolute bottom-6 inset-x-6 p-4 bg-white/95 backdrop-blur-xl border-2 border-[#121216] rounded-2xl shadow-[4px_4px_0px_0px_#121216] text-[#121216] flex items-center justify-between">
                <div>
                  <Badge variant="red" size="sm">Always Included</Badge>
                  <div className="text-sm font-display font-extrabold text-[#121216] mt-1">
                    Free with every 10-piece order
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-zinc-500">Extra Jar</div>
                  <div className="font-display font-black text-lg text-[#DC2626]">₹30</div>
                </div>
              </div>
            </div>

            {/* Floating Glass Stamp Top-Right */}
            <div className="absolute -top-5 -right-4 sm:-right-6 p-4 bg-[#121216]/90 backdrop-blur-xl border-2 border-[#DC2626] rounded-2xl shadow-[4px_4px_0px_0px_#DC2626] text-white flex items-center gap-3">
              <ChineseSeal char="辣" size="sm" />
              <div>
                <div className="text-xs font-display font-extrabold uppercase text-[#DC2626]">
                  Signature Chutney
                </div>
                <div className="text-[11px] text-zinc-300">Unforgiving & Iconic</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OrderQuickModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        defaultMomoId="chicken-steamed"
      />
    </section>
  );
}
