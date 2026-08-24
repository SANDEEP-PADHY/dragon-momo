"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STORES } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { MapPin, Clock, Wifi, SmartphoneNfc, Bike, Car, Store as StoreIcon, ArrowRight } from "lucide-react";

export default function OutletComparison() {
  return (
    <section id="locations-preview" className="py-20 lg:py-28 bg-[#FFFFFF] border-b-[3px] border-[#121216] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ChineseSeal char="龍" size="sm" />
              <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
                Two Distinct Vadodara Experiences
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#121216] tracking-tight">
              OUR <span className="text-[#DC2626]">VADODARA STORES</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-xl font-sans font-medium">
              Whether you crave buzzing outdoor street vibes at Subhanpura or all-day quick dine-in & takeaway at K10 Atlantis Complex on Sarabhai Road.
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            href="/locations"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Store Hub
          </Button>
        </div>

        {/* Two Giant Horizontal Store Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {STORES.map((store) => (
            <div
              key={store.id}
              className="bg-[#F8F8FA] rounded-[36px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] hover:shadow-[12px_12px_0px_0px_#121216] transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Image Banner */}
              <div className="relative w-full aspect-16/9 bg-[#121216] overflow-hidden">
                <Image
                  src={store.image}
                  alt={store.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge variant={store.id === "mamu-lama" ? "red" : "dark"}>
                    {store.badge}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs font-display font-bold uppercase tracking-widest text-[#FEE2E2]">
                    {store.area}
                  </div>
                  <h3 className="font-display font-black text-2xl text-white tracking-tight">
                    {store.name}
                  </h3>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Address & Hours */}
                  <div className="space-y-2.5 pb-4 border-b border-zinc-200 text-sm">
                    <div className="flex items-start gap-2.5 text-zinc-800 font-sans">
                      <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                      <span>
                        <strong>{store.address}</strong> (Vadodara)
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 text-zinc-800 font-sans">
                      <Clock className="w-4 h-4 text-[#DC2626] shrink-0" />
                      <span>{store.hours}</span>
                    </div>
                  </div>

                  {/* Amenities Pills */}
                  <div className="space-y-2">
                    <div className="text-xs font-display font-bold uppercase tracking-wider text-zinc-500">
                      Key Highlights & Facilities
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {store.amenities.map((a) => (
                        <span
                          key={a.label}
                          className={`text-xs px-3 py-1.5 rounded-full border-2 font-display font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[1px_1px_0px_0px_#121216] ${
                            a.highlight
                              ? "bg-white text-[#121216] border-[#121216]"
                              : "bg-zinc-100 text-zinc-700 border-zinc-300"
                          }`}
                        >
                          {a.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Vibe Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {store.vibe.map((v) => (
                      <span
                        key={v}
                        className="text-[11px] font-sans font-medium text-zinc-600 bg-zinc-200/70 px-2.5 py-0.5 rounded-md"
                      >
                        #{v}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-zinc-200 flex items-center justify-between gap-4">
                  <div className="text-xs font-display font-bold text-zinc-500 uppercase">
                    Pricing: <span className="text-[#DC2626]">{store.pricing}</span>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    href="/locations"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    View Store Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
