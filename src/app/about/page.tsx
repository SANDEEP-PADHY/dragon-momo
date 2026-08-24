import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { DragonWatermark, ChineseCloud } from "@/components/ui/DragonMotif";
import { Flame, Sparkles, Heart, MapPin, ArrowRight, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header Banner */}
      <section className="relative py-16 lg:py-24 bg-[#121216] text-white border-b-[3px] border-[#121216] overflow-hidden">
        <DragonWatermark className="top-0 right-0 w-80 h-80 text-white" opacity={0.07} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-zinc-900 border-2 border-[#DC2626] rounded-full shadow-[3px_3px_0px_0px_#DC2626]">
            <ChineseSeal char="龍" size="sm" />
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
              Brand Lore & Flavour Philosophy
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
            THE DRAGON <span className="text-[#DC2626]">NARRATIVE</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans">
            How a relentless passion for high-voltage heat and authentic dumpling craft shaped Vadodara&apos;s most iconic street-food phenomenon.
          </p>
        </div>
      </section>

      {/* Editorial Chapter 1: The Dragon & The Flame */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <ChineseSeal char="辣" size="sm" />
              <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#DC2626]">
                Chapter 01
              </span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#121216] tracking-tight leading-tight">
              Bold Fire in Every Single Fold.
            </h2>

            <p className="text-base text-zinc-700 font-sans leading-relaxed">
              In Chinese mythology, the Dragon represents strength, untamed power, and good fortune. For us in Vadodara, that power translates directly onto the plate: vibrant heat, rich aromatics, and uncompromising street integrity.
            </p>

            <p className="text-base text-zinc-700 font-sans leading-relaxed">
              We started with a simple belief: street food deserves luxury attention. Each momo is filled generously, wrapped with precision, and served piping hot with 10 hefty pieces per standard order.
            </p>

            <div className="p-4 bg-[#FEF2F2] border-2 border-[#DC2626] rounded-2xl flex items-center gap-3">
              <Flame className="w-6 h-6 text-[#DC2626] shrink-0" />
              <span className="text-xs sm:text-sm font-display font-bold text-[#991B1B]">
                &quot;The chutney is not a side dip — it is the soul of our identity.&quot;
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-4/3 rounded-[36px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] overflow-hidden bg-[#121216]">
              <Image
                src="/images/chicken-steamed-momos.jpg"
                alt="Handcrafted Chicken Steamed Momos in Bamboo Steamer"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Chapter 2: The Vadodara Street Food Spirit */}
      <section className="py-20 bg-[#F8F8FA] border-y-[3px] border-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 relative">
              <div className="relative w-full aspect-4/3 rounded-[36px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] overflow-hidden bg-[#121216]">
                <Image
                  src="/images/dragon-vibe.jpg"
                  alt="Outdoor dining street atmosphere at Subhanpura"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-2">
                <ChineseSeal char="原" size="sm" />
                <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#DC2626]">
                  Chapter 02
                </span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-5xl text-[#121216] tracking-tight leading-tight">
                Community, Evenings & Warm Street Light.
              </h2>

              <p className="text-base text-zinc-700 font-sans leading-relaxed">
                Vadodara is a city of food lovers. From college students hanging out near Inorbit Mall at Subhanpura to families grabbing quick takeaways at K10 Atlantis Complex, Dragon Momos brings people together over steaming bamboo baskets.
              </p>

              <p className="text-base text-zinc-700 font-sans leading-relaxed">
                With fast contactless NFC payments, free WiFi, and pocket-friendly pricing (₹130–₹150), we celebrate high-speed contemporary youth culture while honouring classic culinary techniques.
              </p>

              <div className="pt-2">
                <Button variant="primary" size="md" href="/menu" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore The Legends
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="font-display font-black text-3xl text-[#121216]">
            OUR THREE PILLARS
          </h3>
          <p className="text-sm text-zinc-600 font-sans">
            Guiding principles that define every portion we serve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] space-y-3">
            <ChineseSeal char="鮮" size="sm" />
            <h4 className="font-display font-black text-xl text-[#121216]">1. Fresh Daily Steam</h4>
            <p className="text-sm text-zinc-600 font-sans leading-relaxed">
              No stale batches. Every momo is freshly pinched, hand-folded, and steamed or fried upon order.
            </p>
          </div>

          <div className="p-8 bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] space-y-3">
            <ChineseSeal char="辣" size="sm" />
            <h4 className="font-display font-black text-xl text-[#121216]">2. Uncompromised Fire</h4>
            <p className="text-sm text-zinc-600 font-sans leading-relaxed">
              Slow-cooked with sun-dried red chillies and rich garlic. Zero artificial shortcuts.
            </p>
          </div>

          <div className="p-8 bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] space-y-3">
            <ChineseSeal char="原" size="sm" />
            <h4 className="font-display font-black text-xl text-[#121216]">3. Community First</h4>
            <p className="text-sm text-zinc-600 font-sans leading-relaxed">
              Generous 10-piece portions priced accessibly for students and locals alike.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
