import React from "react";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "red" | "dark" | "glass" | "veg" | "non-veg" | "spice";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "md",
  className,
}: BadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-[10px] tracking-wider",
    md: "px-3.5 py-1 text-xs tracking-widest",
  };

  const variantClasses = {
    default: "bg-white text-[#121216] border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216]",
    red: "bg-[#DC2626] text-white border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216]",
    dark: "bg-[#121216] text-white border-2 border-[#121216] shadow-[2px_2px_0px_0px_#DC2626]",
    glass: "bg-white/80 backdrop-blur-md text-[#121216] border border-[#121216]/60 shadow-[2px_2px_0px_0px_#121216]",
    veg: "bg-[#ECFDF5] text-[#047857] border-2 border-[#047857] shadow-[2px_2px_0px_0px_#047857]",
    "non-veg": "bg-[#FEF2F2] text-[#DC2626] border-2 border-[#DC2626] shadow-[2px_2px_0px_0px_#DC2626]",
    spice: "bg-[#DC2626] text-white border-2 border-[#121216] shadow-[2px_2px_0px_0px_#121216]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-display font-bold uppercase rounded-full select-none",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {variant === "veg" && (
        <span className="w-2 h-2 rounded-full bg-[#047857] border border-[#047857]" />
      )}
      {variant === "non-veg" && (
        <span className="w-2 h-2 rounded-full bg-[#DC2626] border border-[#DC2626]" />
      )}
      {variant === "spice" && <Flame className="w-3 h-3 text-white fill-white" />}
      <span>{children}</span>
    </span>
  );
}
