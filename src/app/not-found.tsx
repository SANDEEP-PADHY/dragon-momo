import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { DragonWatermark } from "@/components/ui/DragonMotif";
import { Home, Flame, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-white px-4 py-20 relative overflow-hidden">
      <DragonWatermark className="top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] text-[#DC2626]" opacity={0.08} />

      <div className="max-w-xl w-full text-center relative z-10 space-y-6 bg-[#F8F8FA] p-8 sm:p-12 rounded-[36px] border-[3px] border-[#121216] shadow-[10px_10px_0px_0px_#121216]">
        <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-white border-2 border-[#121216] rounded-full shadow-[2px_2px_0px_0px_#121216]">
          <ChineseSeal char="龍" size="sm" />
          <span className="text-xs font-display font-black uppercase tracking-widest text-[#DC2626]">
            Error 404 • Lost Flavor
          </span>
        </div>

        <div className="space-y-2">
          <div className="font-display font-black text-6xl sm:text-8xl text-[#DC2626] tracking-tight">
            404
          </div>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-[#121216] tracking-tight">
            LOST IN THE DRAGON&apos;S DEN
          </h1>
        </div>

        <p className="text-sm sm:text-base text-zinc-600 font-sans max-w-sm mx-auto leading-relaxed">
          The page or dumpling batch you are seeking has vanished into thin dragon smoke. Let&apos;s return to the fiery feasts of Vadodara.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            href="/"
            leftIcon={<Home className="w-4 h-4" />}
          >
            Return to Dragon Home
          </Button>

          <Button
            variant="outline"
            size="md"
            href="/menu"
            leftIcon={<Flame className="w-4 h-4 text-[#DC2626]" />}
          >
            Explore Menu
          </Button>
        </div>
      </div>
    </div>
  );
}
