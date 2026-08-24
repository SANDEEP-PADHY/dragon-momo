"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STORES } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import {
  MapPin,
  Clock,
  Wifi,
  SmartphoneNfc,
  Bike,
  Car,
  Store,
  Navigation,
  CheckCircle2,
  Phone,
  Sparkles,
} from "lucide-react";

export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "mamu-lama" | "k10-atlantis">("all");
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [orderOutlet, setOrderOutlet] = useState<"mamu-lama" | "k10-atlantis">("mamu-lama");

  const currentHour = new Date().getHours();

  const handleOrderStore = (storeId: "mamu-lama" | "k10-atlantis") => {
    setOrderOutlet(storeId);
    setIsOrderOpen(true);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header Banner */}
      <section className="relative py-16 lg:py-24 bg-[#121216] text-white border-b-[3px] border-[#121216] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-zinc-900 border-2 border-[#DC2626] rounded-full shadow-[3px_3px_0px_0px_#DC2626]">
            <ChineseSeal char="龍" size="sm" />
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
              Vadodara Flagships
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
            OUR <span className="text-[#DC2626]">LOCATIONS</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans">
            Two distinct hubs across Subhanpura and Sarabhai Road. Uncompromising flavour, generous 10-piece portions, and our legendary fiery red chilli chutney.
          </p>
        </div>
      </section>

      {/* Outlet Selector Tabs */}
      <div className="sticky top-[69px] z-30 bg-white/90 backdrop-blur-xl border-b-2 border-[#121216] py-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all border-2 ${
              activeTab === "all"
                ? "bg-[#121216] text-white border-[#121216] shadow-[2px_2px_0px_0px_#DC2626]"
                : "bg-white text-[#121216] border-[#121216] hover:bg-zinc-100"
            }`}
          >
            Show Both Outlets
          </button>
          <button
            onClick={() => setActiveTab("mamu-lama")}
            className={`px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all border-2 ${
              activeTab === "mamu-lama"
                ? "bg-[#DC2626] text-white border-[#121216] shadow-[2px_2px_0px_0px_#121216]"
                : "bg-white text-[#121216] border-[#121216] hover:bg-zinc-100"
            }`}
          >
            Subhanpura Mamu Lama
          </button>
          <button
            onClick={() => setActiveTab("k10-atlantis")}
            className={`px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all border-2 ${
              activeTab === "k10-atlantis"
                ? "bg-[#DC2626] text-white border-[#121216] shadow-[2px_2px_0px_0px_#121216]"
                : "bg-white text-[#121216] border-[#121216] hover:bg-zinc-100"
            }`}
          >
            K10 Atlantis (Sarabhai Rd)
          </button>
        </div>
      </div>

      {/* Stores Detail Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* Store 1: Dragon Momos Mamu Lama */}
        {(activeTab === "all" || activeTab === "mamu-lama") && (
          <div
            id="mamu-lama"
            className="bg-[#FFFFFF] rounded-[36px] border-[3px] border-[#DC2626] shadow-[10px_10px_0px_0px_#121216] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Photo & Badges */}
            <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[500px] bg-[#121216]">
              <Image
                src="/images/dragon-vibe.jpg"
                alt="Dragon Momos Mamu Lama Subhanpura outdoor street seating atmosphere"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-5 left-5">
                <Badge variant="red">Student & Local Cult Icon</Badge>
              </div>
              <div className="absolute bottom-5 inset-x-5 text-white">
                <div className="text-xs font-display font-bold uppercase tracking-widest text-[#FEE2E2]">
                  Outdoor Street Experience
                </div>
                <h3 className="font-display font-black text-3xl text-white">
                  Dragon Momos Mamu Lama
                </h3>
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-8 flex flex-col justify-between bg-[#FAFAFC]">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b-2 border-zinc-200 pb-4">
                  <div>
                    <span className="text-xs font-display font-bold uppercase tracking-wider text-[#DC2626]">
                      Store 01 • Street Landmark
                    </span>
                    <h2 className="font-display font-black text-2xl sm:text-3xl text-[#121216]">
                      Subhanpura (Near Inorbit Mall)
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase block">Portion</span>
                    <span className="font-display font-black text-xl text-[#DC2626]">₹130–₹150 (10 Pcs)</span>
                  </div>
                </div>

                {/* Facts Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
                  <div className="p-4 bg-white rounded-2xl border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216] space-y-1">
                    <div className="flex items-center gap-2 font-display font-bold text-[#121216] text-xs uppercase">
                      <MapPin className="w-4 h-4 text-[#DC2626]" /> Location & Landmark
                    </div>
                    <p className="text-xs text-zinc-600">Subhanpura, Close to Inorbit Mall, Vadodara, Gujarat</p>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216] space-y-1">
                    <div className="flex items-center gap-2 font-display font-bold text-[#121216] text-xs uppercase">
                      <Clock className="w-4 h-4 text-[#DC2626]" /> Timings & Hours
                    </div>
                    <p className="text-xs text-zinc-600">Open Evenings (5:30 PM to 11:30 PM)</p>
                  </div>
                </div>

                {/* Amenities List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#121216]">
                    Verified Features & Amenities
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Store className="w-4 h-4 text-[#DC2626]" /> Outdoor Seating
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Wifi className="w-4 h-4 text-[#DC2626]" /> Free High-Speed WiFi
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <SmartphoneNfc className="w-4 h-4 text-[#DC2626]" /> NFC & Cards
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Bike className="w-4 h-4 text-[#DC2626]" /> Swiggy Delivery
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Sparkles className="w-4 h-4 text-[#DC2626]" /> Casual Student Vibe
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#DC2626]" /> Fresh Daily Steam
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-6 border-t-2 border-zinc-200 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleOrderStore("mamu-lama")}
                  leftIcon={<Bike className="w-4 h-4" />}
                >
                  Order via Swiggy
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  href="https://maps.google.com/?q=Subhanpura+Inorbit+Mall+Vadodara"
                  external
                  leftIcon={<Navigation className="w-4 h-4 text-[#DC2626]" />}
                >
                  Navigate on Maps
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Store 2: Dragon Momo K10 Atlantis */}
        {(activeTab === "all" || activeTab === "k10-atlantis") && (
          <div
            id="k10-atlantis"
            className="bg-[#FFFFFF] rounded-[36px] border-[3px] border-[#121216] shadow-[10px_10px_0px_0px_#121216] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Photo */}
            <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[500px] bg-[#121216]">
              <Image
                src="/images/dragon-hero-feast.jpg"
                alt="Dragon Momo K10 Atlantis Sarabhai Road quick-bite and dine-in spread"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-5 left-5">
                <Badge variant="dark">All-Day Dine-In & Takeaway</Badge>
              </div>
              <div className="absolute bottom-5 inset-x-5 text-white">
                <div className="text-xs font-display font-bold uppercase tracking-widest text-[#FEE2E2]">
                  Commercial Hub Dining
                </div>
                <h3 className="font-display font-black text-3xl text-white">
                  Dragon Momo – K10 Atlantis
                </h3>
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-8 flex flex-col justify-between bg-[#FAFAFC]">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b-2 border-zinc-200 pb-4">
                  <div>
                    <span className="text-xs font-display font-bold uppercase tracking-wider text-[#DC2626]">
                      Store 02 • Fast Casual Hub
                    </span>
                    <h2 className="font-display font-black text-2xl sm:text-3xl text-[#121216]">
                      K10 Atlantis, Sarabhai Road
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase block">Portion</span>
                    <span className="font-display font-black text-xl text-[#DC2626]">₹130–₹150 (10 Pcs)</span>
                  </div>
                </div>

                {/* Facts Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
                  <div className="p-4 bg-white rounded-2xl border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216] space-y-1">
                    <div className="flex items-center gap-2 font-display font-bold text-[#121216] text-xs uppercase">
                      <MapPin className="w-4 h-4 text-[#DC2626]" /> Address
                    </div>
                    <p className="text-xs text-zinc-600">K10 Atlantis Complex, Sarabhai Road, Subhanpura, Vadodara</p>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216] space-y-1">
                    <div className="flex items-center gap-2 font-display font-bold text-[#121216] text-xs uppercase">
                      <Clock className="w-4 h-4 text-[#DC2626]" /> Operating Hours
                    </div>
                    <p className="text-xs text-zinc-600">10:00 AM to 12:00 Midnight (14 Hours Daily)</p>
                  </div>
                </div>

                {/* Amenities List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#121216]">
                    Verified Features & Amenities
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Store className="w-4 h-4 text-[#DC2626]" /> Dine-In Seating
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Car className="w-4 h-4 text-[#DC2626]" /> Free Street Parking
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Clock className="w-4 h-4 text-[#DC2626]" /> 10 AM to Midnight
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <SmartphoneNfc className="w-4 h-4 text-[#DC2626]" /> NFC & Contactless
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <Sparkles className="w-4 h-4 text-[#DC2626]" /> Quick Takeaway
                    </div>
                    <div className="p-2.5 bg-white border border-[#121216] rounded-xl flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#DC2626]" /> Air Conditioned
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-6 border-t-2 border-zinc-200 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleOrderStore("k10-atlantis")}
                  leftIcon={<Store className="w-4 h-4" />}
                >
                  Order Takeaway
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  href="https://maps.google.com/?q=K10+Atlantis+Sarabhai+Road+Vadodara"
                  external
                  leftIcon={<Navigation className="w-4 h-4 text-[#DC2626]" />}
                >
                  Navigate to K10 Atlantis
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <OrderQuickModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        defaultMomoId="chicken-steamed"
      />
    </div>
  );
}
