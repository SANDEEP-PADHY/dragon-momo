import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import SignatureLegends from "@/components/sections/SignatureLegends";
import FieryChutneySection from "@/components/sections/FieryChutneySection";
import WhyDragonMomos from "@/components/sections/WhyDragonMomos";
import OutletComparison from "@/components/sections/OutletComparison";
import MasonryGallery from "@/components/sections/MasonryGallery";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* The Legends (Signature Momos) */}
      <SignatureLegends />

      {/* The Fiery Chutney Story */}
      <FieryChutneySection />

      {/* Why Dragon Momos (Bento Statistics & Features) */}
      <WhyDragonMomos />

      {/* Location Preview (Both Vadodara Outlets) */}
      <OutletComparison />

      {/* Masonry Visual Gallery */}
      <MasonryGallery />

      {/* Final Call to Action */}
      <FinalCTA />
    </div>
  );
}
