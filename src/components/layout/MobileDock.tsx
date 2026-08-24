"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Utensils, MapPin, Sparkles, ShoppingBag, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";

export default function MobileDock() {
  const pathname = usePathname();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const DOCK_ITEMS = [
    { label: "Home", href: "/", icon: Home },
    { label: "Menu", href: "/menu", icon: Utensils },
    { label: "Outlets", href: "/locations", icon: MapPin },
    { label: "Story", href: "/about", icon: Sparkles },
  ];

  return (
    <>
      <div className="lg:hidden fixed bottom-5 inset-x-0 z-40 px-4 pointer-events-none flex justify-center">
        <nav
          className="pointer-events-auto flex items-center justify-between gap-1 p-2 bg-white/90 backdrop-blur-xl border-[3px] border-[#121216] rounded-full shadow-[6px_6px_0px_0px_#121216] max-w-sm w-full transition-transform active:scale-[0.99]"
          aria-label="Mobile Bottom Navigation"
        >
          {DOCK_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-2 px-3 rounded-full text-[10px] font-display font-bold uppercase transition-all",
                  isActive
                    ? "bg-[#DC2626] text-white shadow-[2px_2px_0px_0px_#121216]"
                    : "text-[#121216] hover:bg-black/5"
                )}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Special Order Action in Dock */}
          <button
            onClick={() => setIsOrderModalOpen(true)}
            className="flex flex-col items-center justify-center py-2 px-3.5 bg-[#121216] text-white rounded-full text-[10px] font-display font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#DC2626] hover:bg-[#26262B] transition-transform active:scale-95"
            aria-label="Open Order Dialog"
          >
            <Flame className="w-4 h-4 text-[#DC2626] fill-[#DC2626] animate-flame mb-0.5" />
            <span>Order</span>
          </button>
        </nav>
      </div>

      {/* Quick Order Modal */}
      <OrderQuickModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </>
  );
}
