"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface SmartSearchBannerProps {
  onFilterApply?: (room: string, style: string) => void;
}

export default function SmartSearchBanner({ onFilterApply }: SmartSearchBannerProps) {
  const [selectedRoom, setSelectedRoom] = useState("Modular Kitchen");
  const [selectedStyle, setSelectedStyle] = useState("All Finishes");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useCart();

  const rooms = [
    "Modular Kitchen",
    "WAW System Aluminium Windows",
    "Ambiiance uPVC Windows",
    "Wardrobes & Closets",
    "Glass Railings",
    "Kitchen Appliances",
    "Insect Blinds",
  ];
  const styles = ["Bespoke Architectural", "Premium Luxury", "Contemporary Minimal", "All Finishes"];

  const handleApply = () => {
    if (onFilterApply) {
      onFilterApply(selectedRoom, selectedStyle);
    }
    showToast(`Showing recommendations for ${selectedRoom} (${selectedStyle})`);
    setIsModalOpen(false);
    const elem = document.querySelector("#categories");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-10 bg-[#fbf9f6] border-y border-stone-200/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-stone-900 via-zinc-900 to-stone-800 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c0262d]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Furniture Recommendation Assistant</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium !text-white tracking-tight">
                Find the right furniture for you
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed font-normal">
                Tell us what you&apos;re looking for and we&apos;ll help you choose
                from our range of 2000+ ergonomically crafted products.
              </p>
            </div>

            {/* Quick Interactive Selector */}
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center gap-3">
              <div className="w-full sm:w-auto">
                <label className="block text-[11px] font-semibold text-stone-300 uppercase mb-1">
                  Space / Room
                </label>
                <select
                  value={selectedRoom}
                  onChange={(e) => setSelectedRoom(e.target.value)}
                  className="w-full sm:w-44 bg-white text-gray-900 text-xs font-semibold px-3 py-2.5 rounded-xl border-none focus:ring-2 focus:ring-[#ff5d55]"
                >
                  {rooms.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-full sm:w-auto">
                <label className="block text-[11px] font-semibold text-stone-300 uppercase mb-1">
                  Collection / Style
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full sm:w-44 bg-white text-gray-900 text-xs font-semibold px-3 py-2.5 rounded-xl border-none focus:ring-2 focus:ring-[#ff5d55]"
                >
                  {styles.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-full sm:w-auto pt-0 sm:pt-4">
                <button
                  onClick={handleApply}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#ff5d55] hover:bg-[#e5473f] text-white text-xs font-medium rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group whitespace-nowrap cursor-pointer"
                >
                  <span>Filter Products</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
