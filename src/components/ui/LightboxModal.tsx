"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { ChineseSeal } from "./ChineseSeal";

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  category?: string;
  caption?: string;
}

export function LightboxModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  category,
  caption,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 max-w-4xl w-full bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header with Close */}
        <div className="flex items-center justify-between px-6 py-4 border-b-[3px] border-[#121216] bg-[#F8F8FA]">
          <div className="flex items-center gap-3">
            <ChineseSeal char="龍" size="sm" />
            <div>
              <span className="text-xs font-bold font-display uppercase tracking-widest text-[#DC2626]">
                {category || "Dragon Momos Visuals"}
              </span>
              <h3 className="text-lg font-bold font-display text-[#121216]">{title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white border-2 border-[#121216] flex items-center justify-center shadow-[2px_2px_0px_0px_#121216] hover:bg-[#DC2626] hover:text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Display */}
        <div className="relative w-full aspect-video sm:aspect-4/3 max-h-[65vh] bg-[#121216]">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Caption Bar */}
        {caption && (
          <div className="p-6 bg-white border-t-[3px] border-[#121216]">
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-sans">
              {caption}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
