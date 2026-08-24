"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { OrderQuickModal } from "@/components/ui/OrderQuickModal";
import { ShoppingBag, Flame, Menu as MenuIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Locations", href: "/locations" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300 px-4 sm:px-6 lg:px-8 py-3",
          isScrolled
            ? "bg-white/85 backdrop-blur-xl border-b-2 border-[#121216]/20 shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group select-none focus:outline-none"
          >
            <div className="relative">
              <ChineseSeal
                char="龍"
                size="md"
                className="group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#121216]">
                  DRAGON<span className="text-[#DC2626]">MOMOS</span>
                </span>
                <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
              </div>
              <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[#4B4B58]">
                Vadodara • Fiery Street Food
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/70 backdrop-blur-md border-2 border-[#121216] px-4 py-1.5 rounded-full shadow-[3px_3px_0px_0px_#121216]">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all duration-150",
                    isActive
                      ? "bg-[#DC2626] text-white shadow-[1px_1px_0px_0px_#121216]"
                      : "text-[#121216] hover:text-[#DC2626] hover:bg-black/5"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Order Trigger */}
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsOrderModalOpen(true)}
              leftIcon={<Flame className="w-4 h-4 text-white fill-white animate-flame" />}
              rightIcon={<ShoppingBag className="w-4 h-4" />}
              className="hidden sm:inline-flex"
            >
              Order Now
            </Button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-white border-2 border-[#121216] flex items-center justify-center shadow-[2px_2px_0px_0px_#121216] text-[#121216] hover:bg-zinc-100"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 bg-white/95 backdrop-blur-xl border-[3px] border-[#121216] rounded-[24px] shadow-[6px_6px_0px_0px_#121216] animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-display font-bold uppercase tracking-wider flex items-center justify-between border-2 transition-all",
                      isActive
                        ? "bg-[#DC2626] text-white border-[#121216] shadow-[2px_2px_0px_0px_#121216]"
                        : "bg-white text-[#121216] border-transparent hover:border-zinc-300"
                    )}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="text-xs">●</span>}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Button
                  variant="primary"
                  isFullWidth
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsOrderModalOpen(true);
                  }}
                  leftIcon={<Flame className="w-4 h-4 text-white fill-white" />}
                >
                  Order Dragon Momos
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Quick Order Modal */}
      <OrderQuickModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </>
  );
}
