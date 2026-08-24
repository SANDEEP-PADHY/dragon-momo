"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ALL_MENU_ITEMS, STORES } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { SpiceMeter } from "@/components/ui/SpiceMeter";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { Flame, ShoppingBag, Eye, Sparkles, MapPin, Clock, Info, Plus } from "lucide-react";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [selectedMomo, setSelectedMomo] = useState("chicken-steamed");

  const [lightboxData, setLightboxData] = useState<{
    isOpen: boolean;
    imageSrc: string;
    title: string;
    caption: string;
  }>({
    isOpen: false,
    imageSrc: "",
    title: "",
    caption: "",
  });

  const categories = [
    { id: "all", label: "All Items" },
    { id: "steamed", label: "Steamed Classics" },
    { id: "fried", label: "Fried Signatures" },
    { id: "chutney", label: "The Fiery Chutney" },
  ];

  const filteredItems =
    activeCategory === "all"
      ? ALL_MENU_ITEMS
      : ALL_MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleOrder = (id: string) => {
    setSelectedMomo(id);
    setIsOrderOpen(true);
  };

  const handleZoom = (item: (typeof ALL_MENU_ITEMS)[0]) => {
    setLightboxData({
      isOpen: true,
      imageSrc: item.image,
      title: item.name,
      caption: item.description,
    });
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Menu Hero Banner */}
      <section className="relative py-16 lg:py-24 bg-[#121216] text-white border-b-[3px] border-[#121216] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-zinc-900 border-2 border-[#DC2626] rounded-full shadow-[3px_3px_0px_0px_#DC2626]">
            <ChineseSeal char="名" size="sm" />
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
              Verified Signature Menu
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
            THE DRAGON <span className="text-[#DC2626]">MENU</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans">
            Freshly prepared daily in generous 10-piece portions (₹130–₹150). Served with our signature scarlet fiery red chilli chutney.
          </p>

          {/* Value Highlights Pill Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <span className="px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-display font-bold text-zinc-200">
              10 Pcs Per Order
            </span>
            <span className="px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-display font-bold text-[#DC2626]">
              Chutney Always Included
            </span>
            <span className="px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-display font-bold text-zinc-200">
              Subhanpura & K10 Atlantis
            </span>
          </div>
        </div>
      </section>

      {/* Filter Navigation Bar */}
      <div className="sticky top-[69px] z-30 bg-white/90 backdrop-blur-xl border-b-2 border-[#121216] py-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all border-2 shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-[#DC2626] text-white border-[#121216] shadow-[3px_3px_0px_0px_#121216]"
                    : "bg-[#F8F8FA] text-[#121216] border-[#121216] hover:bg-zinc-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsOrderOpen(true)}
            leftIcon={<Flame className="w-4 h-4 text-white fill-white" />}
            className="shrink-0 hidden md:inline-flex"
          >
            Quick Order
          </Button>
        </div>
      </div>

      {/* Menu Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] hover:shadow-[10px_10px_0px_0px_#121216] transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Product Image */}
              <div className="relative w-full aspect-4/3 bg-[#121216] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge variant={item.dietary === "veg" ? "veg" : item.dietary === "non-veg" ? "non-veg" : "red"} size="sm">
                    {item.dietary}
                  </Badge>
                  <Badge variant="red" size="sm">{item.tag}</Badge>
                </div>
                <button
                  onClick={() => handleZoom(item)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md border border-[#121216] flex items-center justify-center shadow-[2px_2px_0px_0px_#121216] text-[#121216] hover:bg-[#DC2626] hover:text-white transition-colors"
                  aria-label={`View full image of ${item.name}`}
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-black text-xl text-[#121216] leading-snug">
                      {item.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase block">
                        {item.pieces === 1 ? "1 Jar" : `${item.pieces} Pieces`}
                      </span>
                      <span className="font-display font-black text-2xl text-[#DC2626]">
                        ₹{item.price}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed">
                    {item.description}
                  </p>

                  {/* Ingredients Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {item.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="text-[10px] bg-zinc-100 border border-zinc-200 text-zinc-700 px-2 py-0.5 rounded-full font-medium"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Spice Level & Order Action */}
                <div className="space-y-3 pt-4 border-t border-zinc-200">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-500">Spice Intensity:</span>
                    <SpiceMeter level={item.spiceLevel} />
                  </div>

                  <Button
                    variant="primary"
                    isFullWidth
                    size="md"
                    onClick={() => handleOrder(item.id)}
                    leftIcon={<ShoppingBag className="w-4 h-4" />}
                  >
                    Order Now • ₹{item.price}
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {/* Placeholder: More Dragon Specials Coming Soon */}
          <div className="bg-[#F8F8FA] rounded-[32px] border-[3px] border-dashed border-[#121216]/50 p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
            <div className="w-14 h-14 rounded-full bg-white border-2 border-[#121216] flex items-center justify-center shadow-[3px_3px_0px_0px_#121216]">
              <Sparkles className="w-7 h-7 text-[#DC2626]" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-display font-extrabold uppercase tracking-widest text-[#DC2626] bg-[#FEF2F2] px-3 py-1 rounded-full border border-[#DC2626]/30">
                Future Dragon Lab
              </span>
              <h3 className="font-display font-black text-2xl text-[#121216]">
                More Dragon Specials Coming Soon
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 font-sans max-w-xs leading-relaxed">
              We are perfecting new steamed & fried varieties in our Vadodara test kitchen. Stay tuned for official releases!
            </p>
          </div>
        </div>

        {/* Store Availability Note */}
        <div className="p-6 bg-[#FEF2F2] border-[3px] border-[#DC2626] rounded-[28px] shadow-[6px_6px_0px_0px_#121216] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <ChineseSeal char="龍" size="sm" />
            <div>
              <h4 className="font-display font-black text-base text-[#121216]">
                Available across both Vadodara Outlets
              </h4>
              <p className="text-xs text-zinc-700 font-sans">
                Subhanpura Mamu Lama (Open Evenings • Swiggy Delivery) & K10 Atlantis Sarabhai Rd (10 AM to Midnight • Dine-In/Takeaway).
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" href="/locations" className="shrink-0 bg-white">
            View Store Details
          </Button>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxData.isOpen}
        onClose={() => setLightboxData({ ...lightboxData, isOpen: false })}
        imageSrc={lightboxData.imageSrc}
        title={lightboxData.title}
        caption={lightboxData.caption}
      />

      {/* Order Modal */}
      <OrderQuickModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        defaultMomoId={selectedMomo}
      />
    </div>
  );
}
