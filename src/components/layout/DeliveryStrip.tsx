"use client";

import React from "react";
import { Bike, Sparkles, MapPin } from "lucide-react";

export default function DeliveryStrip() {
  return (
    <div className="bg-[#121216] text-white border-b-2 border-[#121216] py-2 px-4 text-xs font-display font-semibold select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Swiggy Availability */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-[#DC2626] text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-white/20">
            <Bike className="w-3 h-3" /> Swiggy Partner
          </span>
          <span className="hidden sm:inline text-zinc-300 font-medium">
            Dragon Momos Subhanpura is live on Swiggy for instant delivery
          </span>
          <span className="sm:hidden text-zinc-300 font-medium">
            Live on Swiggy in Vadodara
          </span>
        </div>

        {/* Right: Vadodara Tag & 10 Pcs Badge */}
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1 text-zinc-400">
            <MapPin className="w-3 h-3 text-[#DC2626]" /> Vadodara, Gujarat
          </span>
          <span className="hidden md:inline bg-zinc-800 text-zinc-200 px-2.5 py-0.5 rounded-full border border-zinc-700">
            ₹130–₹150 for 10 Pcs
          </span>
        </div>
      </div>
    </div>
  );
}
