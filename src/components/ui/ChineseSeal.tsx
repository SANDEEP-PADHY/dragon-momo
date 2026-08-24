import React from "react";
import { cn } from "@/lib/utils";

interface ChineseSealProps {
  char?: "龍" | "辣" | "香" | "原" | "鮮" | "名";
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "solid" | "outline";
}

export function ChineseSeal({
  char = "龍",
  label,
  size = "md",
  className,
  variant = "solid",
}: ChineseSealProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs rounded-lg",
    md: "w-11 h-11 text-base rounded-xl",
    lg: "w-16 h-16 text-2xl rounded-2xl",
  };

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center font-bold tracking-widest transition-transform select-none shadow-[2px_2px_0px_0px_#121216]",
          sizeClasses[size],
          variant === "solid"
            ? "bg-[#DC2626] text-white border-2 border-[#121216]"
            : "bg-white text-[#DC2626] border-2 border-[#DC2626]"
        )}
        style={{
          boxShadow: "2px 2px 0px 0px #121216",
        }}
        title={`Imperial Dragon Seal: ${char}`}
      >
        {/* Inner subtle frame border */}
        <div className="absolute inset-[2px] border border-white/40 rounded-[inherit] pointer-events-none" />
        <span className="font-serif font-black leading-none drop-shadow-sm">{char}</span>
      </div>
      {label && (
        <span className="text-xs uppercase tracking-widest font-display font-bold text-[#121216]">
          {label}
        </span>
      )}
    </div>
  );
}
