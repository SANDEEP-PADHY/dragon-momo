import React from "react";
import { cn } from "@/lib/utils";

interface DragonMotifProps {
  className?: string;
  variant?: "watermark" | "badge" | "cloud" | "corner";
  opacity?: number;
}

export function DragonWatermark({
  className,
  opacity = 0.05,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute select-none transition-opacity duration-700",
        className
      )}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-[#DC2626]"
      >
        {/* Intricate Chinese dragon silhouette paths */}
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Dragon Head & Horns */}
          <path d="M420 180 C400 130, 460 90, 480 70 C470 100, 520 110, 530 140 C550 120, 590 110, 600 130 C580 150, 560 170, 540 190 C580 200, 620 230, 600 270 C570 290, 530 270, 500 260 C470 290, 420 310, 390 280 C370 240, 390 200, 420 180 Z" />
          {/* Dragon Whiskers */}
          <path d="M490 250 Q560 270, 650 250" strokeWidth="2" strokeDasharray="4 2" />
          <path d="M470 260 Q530 320, 620 340" strokeWidth="2" />
          <path d="M420 240 Q350 260, 270 240" strokeWidth="2" />
          {/* Dragon Eye */}
          <circle cx="490" cy="180" r="8" fill="currentColor" />
          <circle cx="492" cy="178" r="3" fill="#FFFFFF" />
          {/* Serpentine Body S-Curves */}
          <path
            d="M400 280 C320 320, 260 400, 290 490 C320 580, 460 590, 510 520 C560 450, 520 370, 440 370 C360 370, 230 450, 200 580 C180 670, 260 760, 380 760 C520 760, 640 680, 680 540 C710 430, 660 320, 570 250"
            strokeWidth="3.5"
          />
          {/* Scale details */}
          <path d="M340 390 Q360 370, 380 390" />
          <path d="M360 420 Q380 400, 400 420" />
          <path d="M320 460 Q340 440, 360 460" />
          <path d="M350 500 Q370 480, 390 500" />
          <path d="M420 520 Q440 500, 460 520" />
          <path d="M480 470 Q500 450, 520 470" />
          <path d="M460 410 Q480 390, 500 410" />
          <path d="M260 560 Q280 540, 300 560" />
          <path d="M240 620 Q260 600, 280 620" />
          <path d="M310 680 Q330 660, 350 680" />
          <path d="M400 710 Q420 690, 440 710" />
          <path d="M500 690 Q520 670, 540 690" />
          <path d="M580 640 Q600 620, 620 640" />
          <path d="M630 550 Q650 530, 670 550" />
          {/* Dragon Claws */}
          <path d="M280 420 L210 400 M280 420 L190 430 M280 420 L220 460" strokeWidth="3" />
          <path d="M520 460 L590 450 M520 460 L610 490 M520 460 L570 520" strokeWidth="3" />
          <path d="M210 640 L140 660 M210 640 L160 700 M210 640 L190 710" strokeWidth="3" />
          {/* Dragon Tail Mane Flame */}
          <path
            d="M380 760 C320 800, 260 790, 220 740 C240 760, 280 770, 300 760 C260 770, 220 730, 230 700"
            strokeWidth="3"
            fill="currentColor"
            fillOpacity="0.15"
          />
        </g>
      </svg>
    </div>
  );
}

export function ChineseCloud({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-20 h-10 text-[#DC2626]", className)}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M30 60 C15 60 5 50 10 35 C15 20 35 20 42 30 C50 15 75 12 85 28 C95 18 120 20 125 35 C145 35 155 50 145 60 C135 70 50 70 30 60 Z" />
      <path d="M45 45 C55 35 75 40 70 55 C65 65 50 65 45 55" strokeWidth="1.5" />
    </svg>
  );
}

export function TraditionalLatticeCorner({ className }: { className?: string }) {
  return (
    <div className={cn("w-8 h-8 pointer-events-none select-none", className)}>
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#121216]">
        <path d="M0 0 H40 V6 H6 V40 H0 V0 Z" fill="currentColor" />
        <path d="M12 12 H28 V16 H16 V28 H12 V12 Z" fill="#DC2626" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
