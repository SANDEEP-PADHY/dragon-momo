import React from "react";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpiceMeterProps {
  level: 1 | 2 | 3 | 4 | 5;
  className?: string;
  showLabel?: boolean;
}

export function SpiceMeter({
  level,
  className,
  showLabel = true,
}: SpiceMeterProps) {
  const spiceLabels = {
    1: "Mild Flame",
    2: "Classic Warmth",
    3: "Dragon Kick",
    4: "Fiery Inferno",
    5: "Legendary Dragon Fire",
  };

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div className="flex items-center gap-0.5" title={`Spice Level: ${level}/5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Flame
            key={i}
            className={cn(
              "w-4 h-4 transition-transform",
              i <= level
                ? "text-[#DC2626] fill-[#DC2626] drop-shadow-sm scale-110"
                : "text-zinc-300 fill-zinc-200"
            )}
          />
        ))}
      </div>
      {showLabel && (
        <span className="text-xs font-display font-bold text-[#991B1B] uppercase tracking-wider">
          {spiceLabels[level]}
        </span>
      )}
    </div>
  );
}
