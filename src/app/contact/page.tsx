"use client";

import React, { useState } from "react";
import { STORES } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ChineseSeal } from "@/components/ui/ChineseSeal";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Clock, Send, Bike, CheckCircle2, MessageSquare, Globe } from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactPage() {
  const [selectedStoreId, setSelectedStoreId] = useState<"mamu-lama" | "k10-atlantis">("mamu-lama");
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Feedback",
    message: "",
  });

  const activeStore = STORES.find((s) => s.id === selectedStoreId) || STORES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#DC2626", "#121216", "#FFFFFF"],
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <section className="relative py-16 lg:py-24 bg-[#121216] text-white border-b-[3px] border-[#121216] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-zinc-900 border-2 border-[#DC2626] rounded-full shadow-[3px_3px_0px_0px_#DC2626]">
            <ChineseSeal char="龍" size="sm" />
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
              Vadodara Hub & Inquiries
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
            CONNECT WITH <span className="text-[#DC2626]">DRAGON</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans">
            Reach out for store inquiries, catering requests, or share your feedback about our fiery red chilli chutney.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Outlet Selector & Information */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#121216]">
                SELECT STORE LOCATION
              </h2>
              <p className="text-sm text-zinc-600 font-sans">
                Choose an outlet to view verified address, operating hours, and amenities.
              </p>

              {/* Toggle Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {STORES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedStoreId(s.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      selectedStoreId === s.id
                        ? "border-[#DC2626] bg-[#FEF2F2] shadow-[4px_4px_0px_0px_#121216]"
                        : "border-[#121216] bg-white hover:bg-zinc-50 shadow-[2px_2px_0px_0px_#121216]"
                    }`}
                  >
                    <div className="text-xs font-bold font-display uppercase text-[#DC2626]">
                      {s.area}
                    </div>
                    <div className="text-sm font-bold text-[#121216] font-display mt-0.5">
                      {s.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Store Card */}
            <div className="p-6 sm:p-8 bg-[#F8F8FA] rounded-[32px] border-[3px] border-[#121216] shadow-[6px_6px_0px_0px_#121216] space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div>
                  <Badge variant="red" size="sm">{activeStore.type}</Badge>
                  <h3 className="font-display font-black text-2xl text-[#121216] mt-1">
                    {activeStore.name}
                  </h3>
                </div>
                <ChineseSeal char="龍" size="sm" />
              </div>

              <div className="space-y-3 text-sm font-sans">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                  <span className="text-zinc-800">
                    <strong>Address:</strong> {activeStore.address}, {activeStore.city}
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                  <span className="text-zinc-800">
                    <strong>Timings:</strong> {activeStore.hours}
                  </span>
                </div>
              </div>

              {/* Amenities Grid */}
              <div className="space-y-2 pt-2 border-t border-zinc-200">
                <span className="text-xs font-bold font-display uppercase tracking-wider text-zinc-500">
                  Facilities Available:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeStore.amenities.map((a) => (
                    <span
                      key={a.label}
                      className="px-3 py-1 bg-white border border-[#121216] rounded-full text-xs font-display font-bold uppercase shadow-[1px_1px_0px_0px_#121216]"
                    >
                      {a.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Swiggy or Directions CTA */}
              <div className="pt-2">
                {activeStore.deliveryAvailable ? (
                  <Button
                    variant="primary"
                    size="md"
                    isFullWidth
                    href="https://www.swiggy.com"
                    external
                    leftIcon={<Bike className="w-4 h-4" />}
                  >
                    Order via Swiggy Vadodara
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="md"
                    isFullWidth
                    href="https://maps.google.com/?q=K10+Atlantis+Sarabhai+Road+Vadodara"
                    external
                    leftIcon={<MapPin className="w-4 h-4" />}
                  >
                    Navigate on Google Maps
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry & Feedback Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-10 bg-white rounded-[36px] border-[3px] border-[#121216] shadow-[8px_8px_0px_0px_#121216] space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ChineseSeal char="辣" size="sm" />
                  <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#DC2626]">
                    Feedback & Inquiries
                  </span>
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#121216]">
                  SEND US A MESSAGE
                </h3>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-4 bg-[#FEF2F2] border-2 border-[#DC2626] rounded-2xl">
                  <CheckCircle2 className="w-12 h-12 text-[#DC2626] mx-auto" />
                  <h4 className="font-display font-black text-xl text-[#121216]">
                    Message Received!
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-600 font-sans">
                    Thank you for reaching out to Dragon Momos Vadodara. Our team will review your message promptly.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                    Send Another Note
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  <div>
                    <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-700 block mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Patel"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#121216] text-sm focus:outline-none focus:border-[#DC2626] focus:bg-[#FFF5F5]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-700 block mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="rahul@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#121216] text-sm focus:outline-none focus:border-[#DC2626] focus:bg-[#FFF5F5]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-700 block mb-1.5">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#121216] text-sm focus:outline-none focus:border-[#DC2626] focus:bg-[#FFF5F5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-700 block mb-1.5">
                      Subject
                    </label>
                    <select
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#121216] text-sm bg-white focus:outline-none focus:border-[#DC2626]"
                    >
                      <option>General Feedback</option>
                      <option>Chutney Spice Appreciation</option>
                      <option>Catering & Bulk Momo Orders (10 Pcs/box)</option>
                      <option>Store Experience (Subhanpura)</option>
                      <option>Store Experience (K10 Atlantis)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold font-display uppercase tracking-wider text-zinc-700 block mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share your thoughts with the Dragon team..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#121216] text-sm focus:outline-none focus:border-[#DC2626] focus:bg-[#FFF5F5]"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="primary"
                      isFullWidth
                      size="lg"
                      type="submit"
                      rightIcon={<Send className="w-4 h-4" />}
                    >
                      Transmit Message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
