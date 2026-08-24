"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SIGNATURE_LEGENDS } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { SpiceMeter } from "@/components/ui/SpiceMeter";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { Flame, ShoppingBag, Eye, Sparkles } from "lucide-react";

export default function SignatureLegends() {
  const [activeMomo, setActiveMomo] = useState<string | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [selectedForOrder, setSelectedForOrder] = useState("chicken-steamed");

  // Lightbox state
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

  const handleOrder = (id: string) => {
    setSelectedForOrder(id);
    setIsOrderOpen(true);
  };

  const handleZoom = (item: (typeof SIGNATURE_LEGENDS)[0]) => {
    setLightboxData({
      isOpen: true,
      imageSrc: item.image,
      title: item.name,
      caption: item.description,
    });
  };

  return (
    <section id="legends" className="py-20 lg:py-28 bg-[#F8F8FA] border-y-[3px] border-[#121216] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ChineseSeal char="名" size="sm" />
              <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
                The Vadodara Triad
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#121216] tracking-tight">
              THE <span className="text-[#DC2626] underline decoration-4 underline-offset-8">LEGENDS</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4B4B58] max-w-xl font-sans font-medium">
              Only the verified signatures that defined our heritage. Handcrafted daily in 10-piece portions with our famous fiery red chilli chutney.
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            href="/menu"
            rightIcon={<Sparkles className="w-4 h-4 text-[#DC2626]" />}
          >
            Full Menu & Pricing
          </Button>
        </div>

        {/* Asymmetrical 3-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card 1 (Large Feature - Chicken Steamed Momos) */}
          <div className="lg:col-span-7 group bg-white rounded-[36px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] overflow-hidden flex flex-col justify-between hover:shadow-[12px_12px_0px_0px_#121216] transition-all duration-300">
            {/* Image Box */}
            <div className="relative w-full aspect-16/10 bg-[#121216] overflow-hidden">
              <Image
                src={SIGNATURE_LEGENDS[0].image}
                alt={SIGNATURE_LEGENDS[0].name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge variant="non-veg">{SIGNATURE_LEGENDS[0].dietary}</Badge>
                <Badge variant="red">{SIGNATURE_LEGENDS[0].tag}</Badge>
              </div>
              <button
                onClick={() => handleZoom(SIGNATURE_LEGENDS[0])}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border-2 border-[#121216] flex items-center justify-center shadow-[2px_2px_0px_0px_#121216] text-[#121216] hover:bg-[#DC2626] hover:text-white transition-colors"
                aria-label="Zoom Chicken Steamed Momos"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            {/* Content Box */}
            <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-[#121216]">
                    {SIGNATURE_LEGENDS[0].name}
                  </h3>
                  <div className="text-right">
                    <span className="text-xs font-bold text-zinc-500 uppercase">10 Pieces</span>
                    <div className="font-display font-black text-2xl text-[#DC2626]">
                      ₹{SIGNATURE_LEGENDS[0].price}
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-zinc-600 font-sans leading-relaxed">
                  {SIGNATURE_LEGENDS[0].description}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200">
                  <SpiceMeter level={SIGNATURE_LEGENDS[0].spiceLevel} />
                  <div className="text-xs font-bold text-zinc-500">
                    Includes Fiery Red Chilli Chutney
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  variant="primary"
                  isFullWidth
                  size="md"
                  onClick={() => handleOrder(SIGNATURE_LEGENDS[0].id)}
                  leftIcon={<ShoppingBag className="w-4 h-4" />}
                >
                  Order Chicken Steamed • ₹{SIGNATURE_LEGENDS[0].price}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column Stack (Paneer Fried & Veg Steamed) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Card 2: Paneer Fried Momos */}
            <div className="group bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] overflow-hidden flex flex-col sm:flex-row hover:shadow-[10px_10px_0px_0px_#121216] transition-all duration-300">
              <div className="relative w-full sm:w-48 aspect-square sm:aspect-auto shrink-0 bg-[#121216] overflow-hidden">
                <Image
                  src={SIGNATURE_LEGENDS[1].image}
                  alt={SIGNATURE_LEGENDS[1].name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="veg" size="sm">{SIGNATURE_LEGENDS[1].dietary}</Badge>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold font-display uppercase tracking-wider text-[#DC2626]">
                      {SIGNATURE_LEGENDS[1].tag}
                    </span>
                    <span className="font-display font-black text-xl text-[#DC2626]">
                      ₹{SIGNATURE_LEGENDS[1].price}
                    </span>
                  </div>
                  <h4 className="font-display font-extrabold text-lg text-[#121216]">
                    {SIGNATURE_LEGENDS[1].name}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1 font-sans line-clamp-2">
                    {SIGNATURE_LEGENDS[1].description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2">
                  <SpiceMeter level={SIGNATURE_LEGENDS[1].spiceLevel} showLabel={false} />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOrder(SIGNATURE_LEGENDS[1].id)}
                  >
                    Order (10 Pcs)
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 3: Veg Steamed Momos */}
            <div className="group bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] overflow-hidden flex flex-col sm:flex-row hover:shadow-[10px_10px_0px_0px_#121216] transition-all duration-300">
              <div className="relative w-full sm:w-48 aspect-square sm:aspect-auto shrink-0 bg-[#121216] overflow-hidden">
                <Image
                  src={SIGNATURE_LEGENDS[2].image}
                  alt={SIGNATURE_LEGENDS[2].name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="veg" size="sm">{SIGNATURE_LEGENDS[2].dietary}</Badge>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold font-display uppercase tracking-wider text-[#DC2626]">
                      {SIGNATURE_LEGENDS[2].tag}
                    </span>
                    <span className="font-display font-black text-xl text-[#DC2626]">
                      ₹{SIGNATURE_LEGENDS[2].price}
                    </span>
                  </div>
                  <h4 className="font-display font-extrabold text-lg text-[#121216]">
                    {SIGNATURE_LEGENDS[2].name}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1 font-sans line-clamp-2">
                    {SIGNATURE_LEGENDS[2].description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2">
                  <SpiceMeter level={SIGNATURE_LEGENDS[2].spiceLevel} showLabel={false} />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOrder(SIGNATURE_LEGENDS[2].id)}
                  >
                    Order (10 Pcs)
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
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
        defaultMomoId={selectedForOrder}
      />
    </section>
  );
}
