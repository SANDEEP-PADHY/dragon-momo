"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { DragonWatermark } from "@/components/ui/DragonMotif";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import { Flame, ShoppingBag, MapPin, Sparkles } from "lucide-react";

export default function FinalCTA() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  return (
    <section className="relative py-24 lg:py-32 bg-[#DC2626] text-white border-b-[3px] border-[#121216] overflow-hidden select-none">
      {/* Background Dragon Vector Art */}
      <DragonWatermark className="top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[900px] text-white pointer-events-none" opacity={0.08} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        {/* Seal Badge */}
        <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-white border-2 border-[#121216] rounded-full shadow-[4px_4px_0px_0px_#121216] text-[#121216]">
          <ChineseSeal char="龍" size="sm" />
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
            Vadodara Food Heritage
          </span>
        </div>

        {/* Giant Statement */}
        <div className="space-y-4">
          <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
            READY FOR THE <br />
            <span className="bg-[#121216] text-white px-4 py-1 inline-block rounded-2xl border-[3px] border-white shadow-[6px_6px_0px_0px_#121216] rotate-[-1deg] my-2">
              DRAGON BITE?
            </span>
          </h2>
          <p className="text-base sm:text-xl text-[#FEE2E2] max-w-2xl mx-auto font-sans font-medium">
            10-piece portions of steaming hot perfection or golden crispy crunch, dunked in the spiciest scarlet chutney in Gujarat.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            variant="secondary"
            size="xl"
            onClick={() => setIsOrderOpen(true)}
            leftIcon={<Flame className="w-5 h-5 text-[#DC2626] fill-[#DC2626] animate-flame" />}
            rightIcon={<ShoppingBag className="w-5 h-5" />}
          >
            Order Now (₹130–₹150)
          </Button>

          <Button
            variant="outline"
            size="xl"
            href="/locations"
            leftIcon={<MapPin className="w-5 h-5 text-[#DC2626]" />}
            className="bg-white text-[#121216] border-[3px] border-[#121216] shadow-[4px_4px_0px_0px_#121216] hover:bg-[#F8F8FA]"
          >
            Visit Us Today
          </Button>
        </div>
      </div>

      <OrderQuickModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </section>
  );
}
