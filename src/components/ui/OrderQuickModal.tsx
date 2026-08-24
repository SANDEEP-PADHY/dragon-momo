"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Bike, Store, Sparkles, CheckCircle2, Flame, MapPin, Clock } from "lucide-react";
import { Button } from "./Button";
import { ChineseSeal } from "./ChineseSeal";
import { Badge } from "./Badge";
import { SIGNATURE_LEGENDS } from "@/lib/data";
import confetti from "canvas-confetti";

interface OrderQuickModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMomoId?: string;
}

export function OrderQuickModal({
  isOpen,
  onClose,
  defaultMomoId = "chicken-steamed",
}: OrderQuickModalProps) {
  const [selectedOutlet, setSelectedOutlet] = useState<"mamu-lama" | "k10-atlantis">("mamu-lama");
  const [selectedItem, setSelectedItem] = useState(defaultMomoId);
  const [quantity, setQuantity] = useState(1);
  const [extraChutney, setExtraChutney] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const currentProduct =
    SIGNATURE_LEGENDS.find((item) => item.id === selectedItem) || SIGNATURE_LEGENDS[0];

  const chutneyPrice = extraChutney ? 30 : 0;
  const totalPrice = currentProduct.price * quantity + chutneyPrice;

  const handleConfirmOrder = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#DC2626", "#121216", "#FFD700", "#FFFFFF"],
    });
    setOrderPlaced(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div className="relative z-10 max-w-xl w-full bg-white rounded-[32px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-[3px] border-[#121216] bg-[#F8F8FA]">
          <div className="flex items-center gap-3">
            <ChineseSeal char="龍" size="sm" />
            <div>
              <span className="text-[11px] font-bold font-display uppercase tracking-widest text-[#DC2626]">
                Vadodara Fast Checkout
              </span>
              <h3 className="text-lg font-bold font-display text-[#121216]">Order Dragon Momos</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white border-2 border-[#121216] flex items-center justify-center shadow-[2px_2px_0px_0px_#121216] hover:bg-[#DC2626] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlaced ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 bg-[#FEF2F2] border-[3px] border-[#DC2626] rounded-full flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_#121216]">
              <CheckCircle2 className="w-10 h-10 text-[#DC2626]" />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold font-display text-[#121216]">Dragon Order Ready!</h4>
              <p className="text-sm text-zinc-600 max-w-sm mx-auto">
                {selectedOutlet === "mamu-lama"
                  ? "Redirecting your order to Swiggy delivery for Subhanpura Mamu Lama outlet."
                  : "Your takeaway token is prepared for Dragon Momo K10 Atlantis (Sarabhai Road)."}
              </p>
            </div>
            <div className="p-4 bg-[#F8F8FA] border-2 border-[#121216] rounded-2xl text-left space-y-2 text-sm">
              <div className="flex justify-between font-bold">
                <span>{quantity}x {currentProduct.name} (10 Pcs)</span>
                <span>₹{currentProduct.price * quantity}</span>
              </div>
              {extraChutney && (
                <div className="flex justify-between text-zinc-600 text-xs">
                  <span>+ 1x Extra Fiery Red Chilli Chutney Jar</span>
                  <span>₹30</span>
                </div>
              )}
              <div className="border-t border-zinc-300 pt-2 flex justify-between font-bold text-base text-[#DC2626]">
                <span>Total Amount:</span>
                <span>₹{totalPrice}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {selectedOutlet === "mamu-lama" ? (
                <Button
                  variant="primary"
                  isFullWidth
                  href="https://www.swiggy.com"
                  external
                  leftIcon={<Bike className="w-5 h-5" />}
                >
                  Proceed on Swiggy
                </Button>
              ) : (
                <Button
                  variant="primary"
                  isFullWidth
                  href="/locations"
                  leftIcon={<MapPin className="w-5 h-5" />}
                  onClick={onClose}
                >
                  Get Store Directions
                </Button>
              )}
              <Button variant="outline" onClick={() => setOrderPlaced(false)}>
                Modify Order
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* Step 1: Select Outlet */}
            <div className="space-y-2">
              <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-500">
                1. Select Vadodara Outlet
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedOutlet("mamu-lama")}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                    selectedOutlet === "mamu-lama"
                      ? "border-[#DC2626] bg-[#FEF2F2] shadow-[3px_3px_0px_0px_#121216]"
                      : "border-[#121216] bg-white hover:bg-zinc-50 shadow-[2px_2px_0px_0px_#121216]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold font-display uppercase text-[#DC2626]">
                      Mamu Lama
                    </span>
                    <Badge variant="red" size="sm">Swiggy</Badge>
                  </div>
                  <div className="text-xs font-bold text-[#121216]">Subhanpura (Near Inorbit)</div>
                  <div className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#DC2626]" /> Open Evenings
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedOutlet("k10-atlantis")}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                    selectedOutlet === "k10-atlantis"
                      ? "border-[#DC2626] bg-[#FEF2F2] shadow-[3px_3px_0px_0px_#121216]"
                      : "border-[#121216] bg-white hover:bg-zinc-50 shadow-[2px_2px_0px_0px_#121216]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold font-display uppercase text-[#DC2626]">
                      K10 Atlantis
                    </span>
                    <Badge variant="dark" size="sm">Dine-In</Badge>
                  </div>
                  <div className="text-xs font-bold text-[#121216]">Sarabhai Road</div>
                  <div className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#DC2626]" /> 10 AM – Midnight
                  </div>
                </button>
              </div>
            </div>

            {/* Step 2: Select Momo Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-500">
                2. Choose Signature Momo (10 Pieces)
              </label>
              <div className="space-y-2">
                {SIGNATURE_LEGENDS.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item.id)}
                    className={`flex items-center justify-between p-3 rounded-2xl border-2 cursor-pointer transition-all ${
                      selectedItem === item.id
                        ? "border-[#DC2626] bg-[#FEF2F2] shadow-[3px_3px_0px_0px_#121216]"
                        : "border-[#121216] bg-white hover:bg-zinc-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#121216] shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#121216] flex items-center gap-2">
                          {item.name}
                          <Badge variant={item.dietary === "veg" ? "veg" : "non-veg"} size="sm">
                            {item.dietary}
                          </Badge>
                        </div>
                        <div className="text-xs text-zinc-500">10 Pieces • {item.tag}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-bold font-display text-[#121216]">
                        ₹{item.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Quantity & Addons */}
            <div className="flex items-center justify-between p-4 bg-[#F8F8FA] rounded-2xl border-2 border-[#121216]">
              <div>
                <div className="text-xs font-bold font-display uppercase text-zinc-500">Portions</div>
                <div className="text-sm font-bold text-[#121216]">{quantity * 10} Momos Total</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 rounded-full bg-white border-2 border-[#121216] font-bold text-lg flex items-center justify-center hover:bg-zinc-100 shadow-[1px_1px_0px_0px_#121216]"
                >
                  -
                </button>
                <span className="font-display font-bold text-lg min-w-6 text-center">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 rounded-full bg-white border-2 border-[#121216] font-bold text-lg flex items-center justify-center hover:bg-zinc-100 shadow-[1px_1px_0px_0px_#121216]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add Extra Chutney */}
            <label className="flex items-center justify-between p-3.5 bg-red-50/70 rounded-2xl border-2 border-[#DC2626] cursor-pointer">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={extraChutney}
                  onChange={(e) => setExtraChutney(e.target.checked)}
                  className="w-5 h-5 accent-[#DC2626] rounded"
                />
                <div>
                  <div className="text-xs font-bold text-[#991B1B] flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#DC2626]" /> Add Extra Fiery Chutney (+₹30)
                  </div>
                  <div className="text-[11px] text-zinc-600">Original scarlet chilli garlic dip</div>
                </div>
              </div>
              <span className="text-xs font-bold font-display text-[#DC2626]">+₹30</span>
            </label>

            {/* Total Bar & Confirm */}
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                isFullWidth
                onClick={handleConfirmOrder}
                rightIcon={<Sparkles className="w-5 h-5" />}
              >
                Confirm • ₹{totalPrice}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
