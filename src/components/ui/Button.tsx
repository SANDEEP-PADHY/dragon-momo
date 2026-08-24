"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "glass" | "danger" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  external?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isFullWidth?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  external,
  leftIcon,
  rightIcon,
  isFullWidth,
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-display font-bold uppercase tracking-wider transition-all duration-200 select-none cursor-pointer focus:outline-none disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs rounded-full gap-1.5",
    md: "px-6 py-3 text-sm rounded-full gap-2",
    lg: "px-8 py-4 text-base rounded-full gap-2.5",
    xl: "px-10 py-5 text-lg rounded-full gap-3",
  };

  const variantClasses = {
    primary:
      "bg-[#DC2626] text-white border-[3px] border-[#121216] shadow-[4px_4px_0px_0px_#121216] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#121216] hover:bg-[#B91C1C] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#121216]",
    secondary:
      "bg-[#121216] text-white border-[3px] border-[#121216] shadow-[4px_4px_0px_0px_#DC2626] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#DC2626] hover:bg-[#26262B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#DC2626]",
    outline:
      "bg-white text-[#121216] border-[3px] border-[#121216] shadow-[4px_4px_0px_0px_#121216] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#121216] hover:bg-[#F8F8FA] hover:text-[#DC2626] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#121216]",
    glass:
      "bg-white/80 backdrop-blur-md text-[#121216] border-[2px] border-[#121216] shadow-[3px_3px_0px_0px_#121216] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[5px_5px_0px_0px_#121216] hover:bg-white active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#121216]",
    danger:
      "bg-[#991B1B] text-white border-[3px] border-[#121216] shadow-[4px_4px_0px_0px_#121216] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#121216] hover:bg-[#7F1D1D] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#121216]",
    ghost:
      "bg-transparent text-[#121216] hover:bg-black/5 rounded-full hover:text-[#DC2626]",
  };

  const combinedClasses = cn(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    isFullWidth && "w-full",
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled} {...props}>
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
