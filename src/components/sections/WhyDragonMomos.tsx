"use client";

import React from "react";
import { BRUTALIST_STATS } from "@/lib/data";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { Boxes, BadgeIndianRupee, MapPin, Flame, Wifi, Clock, Sparkles } from "lucide-react";

export default function WhyDragonMomos() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Boxes":
        return <Boxes className="w-6 h-6 text-[#DC2626]" />;
      case "BadgeIndianRupee":
        return <BadgeIndianRupee className="w-6 h-6 text-[#DC2626]" />;
      case "MapPin":
        return <MapPin className="w-6 h-6 text-[#DC2626]" />;
      case "Flame":
        return <Flame className="w-6 h-6 text-[#DC2626] fill-[#DC2626]" />;
      case "Wifi":
        return <Wifi className="w-6 h-6 text-[#DC2626]" />;
      case "Clock":
        return <Clock className="w-6 h-6 text-[#DC2626]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#DC2626]" />;
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-white border-b-[3px] border-[#121216] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2">
            <ChineseSeal char="原" size="sm" />
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
              Vadodara&apos;s High-Value Street Standard
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-[#121216] tracking-tight">
            WHY <span className="text-[#DC2626]">DRAGON MOMOS</span>?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 font-sans font-medium">
            Strictly authentic street flavors with generous portions and unmatched hospitality across Subhanpura and Sarabhai Road.
          </p>
        </div>

        {/* Bento Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {BRUTALIST_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-6 sm:p-8 bg-[#F8F8FA] rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] hover:shadow-[10px_10px_0px_0px_#DC2626] transition-all duration-300 hover:-translate-y-1 space-y-4 group ${
                idx % 2 === 1 ? "md:translate-y-2" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#121216] flex items-center justify-center shadow-[2px_2px_0px_0px_#121216] group-hover:bg-[#FEF2F2] transition-colors">
                  {getIcon(stat.icon)}
                </div>
                <span className="text-xs font-display font-bold text-zinc-400 uppercase tracking-widest">
                  0{idx + 1}
                </span>
              </div>

              <div className="space-y-1">
                <div className="font-display font-black text-3xl sm:text-4xl text-[#121216] tracking-tight group-hover:text-[#DC2626] transition-colors">
                  {stat.value}
                </div>
                <div className="font-display font-bold text-base text-zinc-800 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed border-t border-zinc-200 pt-3">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
