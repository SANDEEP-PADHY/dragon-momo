import React from "react";
import MasonryGallery from "@/components/sections/MasonryGallery";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { DragonWatermark } from "@/components/ui/DragonMotif";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header Banner */}
      <section className="relative py-16 lg:py-24 bg-[#121216] text-white border-b-[3px] border-[#121216] overflow-hidden">
        <DragonWatermark className="top-0 right-0 w-80 h-80 text-white" opacity={0.07} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-zinc-900 border-2 border-[#DC2626] rounded-full shadow-[3px_3px_0px_0px_#DC2626]">
            <ChineseSeal char="鮮" size="sm" />
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
              Visual Archive
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
            THE DRAGON <span className="text-[#DC2626]">GALLERY</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans">
            High-resolution visual journey through our steamed classics, crispy fried sensations, iconic crimson chili chutney, and Vadodara outlet atmosphere.
          </p>
        </div>
      </section>

      {/* Main Interactive Masonry Gallery */}
      <MasonryGallery />
    </div>
  );
}
