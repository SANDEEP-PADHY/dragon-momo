"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/data";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { Eye, Sparkles } from "lucide-react";

export default function MasonryGallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxData, setLightboxData] = useState<{
    isOpen: boolean;
    imageSrc: string;
    title: string;
    category?: string;
    caption?: string;
  }>({
    isOpen: false,
    imageSrc: "",
    title: "",
    category: "",
    caption: "",
  });

  const categories = ["All", "Steamed Momos", "Fried Momos", "The Chutney", "Atmosphere"];

  const filteredItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const openLightbox = (item: (typeof GALLERY_ITEMS)[0]) => {
    setLightboxData({
      isOpen: true,
      imageSrc: item.image,
      title: item.title,
      category: item.category,
      caption: item.caption,
    });
  };

  return (
    <section className="py-20 lg:py-28 bg-[#F8F8FA] border-b-[3px] border-[#121216] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header & Filter Chips */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ChineseSeal char="鮮" size="sm" />
              <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
                Culinary & Atmospheric Archive
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#121216] tracking-tight">
              DRAGON <span className="text-[#DC2626]">GALLERY</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-xl font-sans font-medium">
              Steamed delicacies, blistered golden frying, bubbling scarlet chilli dip, and twilight street vibrations in Vadodara.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all border-2 ${
                  filter === cat
                    ? "bg-[#DC2626] text-white border-[#121216] shadow-[2px_2px_0px_0px_#121216]"
                    : "bg-white text-[#121216] border-[#121216] hover:bg-zinc-100 shadow-[1px_1px_0px_0px_#121216]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Masonry Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className={`group relative rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] hover:shadow-[10px_10px_0px_0px_#121216] overflow-hidden cursor-pointer transition-all duration-300 bg-[#121216] ${
                item.span || "col-span-12 md:col-span-6 row-span-1"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Top Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md border border-[#121216] text-[#121216] text-[11px] font-display font-extrabold uppercase rounded-full shadow-[2px_2px_0px_0px_#121216]">
                  {item.category}
                </span>
              </div>

              {/* Top Zoom Trigger */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-[#121216] flex items-center justify-center text-[#121216] opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1 transition-all duration-200 shadow-[2px_2px_0px_0px_#121216]">
                <Eye className="w-4 h-4 text-[#DC2626]" />
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-5 inset-x-5 text-white space-y-1">
                <h4 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-300 font-sans line-clamp-2 font-medium">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview */}
      <LightboxModal
        isOpen={lightboxData.isOpen}
        onClose={() => setLightboxData({ ...lightboxData, isOpen: false })}
        imageSrc={lightboxData.imageSrc}
        title={lightboxData.title}
        category={lightboxData.category}
        caption={lightboxData.caption}
      />
    </section>
  );
}
