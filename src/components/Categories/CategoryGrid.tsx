"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { howCanWeHelpTabs } from "@/data/statusData";
import { useCart } from "@/context/CartContext";
import { Reveal } from "@/components/UI/Reveal";
import { SectionBackdrop } from "@/components/UI/SectionBackdrop";

interface CategoryGridProps {
  onSelectCategory?: (categoryName: string) => void;
  // Set from the header menu / search; `key` changes on every request so repeat clicks still apply
  selection?: { name: string; key: number } | null;
}

const displayTabs = howCanWeHelpTabs;

function findTabIndex(name: string) {
  const query = name.trim().toLowerCase();
  return displayTabs.findIndex(
    (tab) =>
      tab.tabName.toLowerCase() === query ||
      tab.aliases?.some((alias) => alias.toLowerCase() === query) ||
      tab.items.some((item) => item.name.toLowerCase() === query)
  );
}

export default function CategoryGrid({ selection }: CategoryGridProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [appliedSelectionKey, setAppliedSelectionKey] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(20);
  const { openConsultation } = useCart();

  // Switch to the tab requested from the header menu / search
  if (selection && selection.key !== appliedSelectionKey) {
    setAppliedSelectionKey(selection.key);
    const idx = findTabIndex(selection.name);
    if (idx >= 0) {
      setActiveTabIdx(idx);
      setScrollProgress(20);
    }
  }

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
  }, [activeTabIdx]);

  const currentTab = displayTabs[activeTabIdx] || displayTabs[0];

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const totalScroll = scrollWidth - clientWidth;
      if (totalScroll > 0) {
        const progress = 20 + (scrollLeft / totalScroll) * 80;
        setScrollProgress(progress);
      }
    }
  };

  const scrollByCards = (dir: "prev" | "next") => {
    if (!scrollRef.current) return;
    const step = Math.max(280, Math.round(scrollRef.current.clientWidth * 0.7));
    scrollRef.current.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="categories"
      className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-espresso text-white border-y border-[#3a332e] scroll-mt-24 sm:scroll-mt-32"
    >
      {/* Soft-focus architectural kitchen bokeh backdrop */}
      <SectionBackdrop
        imageSrc="/images/site/look-kitchen.jpg"
        tone="espresso"
        imageClassName="object-center blur-[12px] scale-[1.06]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-12 w-[420px] h-[420px] rounded-full bg-[#ff5d55]/[0.08] blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* Section Heading + Subtle Carousel Arrows */}
        <Reveal variant="up">
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium !text-white tracking-tight drop-shadow-xs">
              How can we help you?
            </h2>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollByCards("prev")}
                aria-label="Previous category items"
                className="w-9 h-9 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-[#332f2c] hover:border-white hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards("next")}
                aria-label="Next category items"
                className="w-9 h-9 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-[#332f2c] hover:border-white hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Transparent Borderless 7 Tabs (No background boxes) */}
        <Reveal variant="fade" delay={60}>
          <div className="mb-8 w-full overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
            <div className="inline-flex lg:grid lg:grid-cols-7 border-b border-white/20 min-w-max lg:min-w-0 w-auto lg:w-full">
              {displayTabs.map((tab, idx) => {
                const isActive = activeTabIdx === idx;

                return (
                  <button
                    key={tab.tabName}
                    onClick={() => {
                      setActiveTabIdx(idx);
                      setScrollProgress(20);
                    }}
                    className={`relative flex items-center justify-center py-3 px-4 lg:px-2 text-center text-xs sm:text-[13px] font-medium bg-transparent transition-colors duration-200 cursor-pointer whitespace-nowrap lg:whitespace-normal leading-snug drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] ${
                      isActive
                        ? "!text-white font-semibold"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    <span className="block">{tab.tabName}</span>
                    {/* Animated coral bottom active underline indicator */}
                    <span
                      className={`absolute bottom-0 left-3 right-3 sm:left-4 sm:right-4 h-[2px] bg-[#ff5d55] origin-left transition-transform duration-300 ease-out ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Category Cards Horizontal Slider (Original borderless clean style, no card bg/border) */}
        <div
          key={currentTab.tabName}
          ref={scrollRef}
          onScroll={handleScroll}
          className="sbk-stagger flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth pb-4 pt-1 -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {currentTab.items.map((item, i) => (
            <button
              key={`${currentTab.tabName}-${i}`}
              type="button"
              onClick={() => openConsultation(`${currentTab.tabName} — ${item.name}`)}
              className="shrink-0 w-64 sm:w-72 group cursor-pointer block text-left"
            >
              {/* Rounded rectangular photo */}
              <span className="relative block w-full aspect-[16/10] rounded-md overflow-hidden bg-stone-800 shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-0.5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </span>

              {/* Clean title, red accent line, optional subtitle & studio CTA */}
              <span className="block mt-3.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
                <span className="block text-base font-medium text-white group-hover:text-[#ff5d55] transition-colors">
                  {item.name}
                </span>
                <span className="block w-6 h-0.5 bg-[#ff5d55] mt-1 group-hover:w-12 transition-all duration-300" />
                {item.subtitle && (
                  <span className="block text-xs text-white/80 mt-2 line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </span>
                )}
                <span className="mt-2 inline-flex items-center gap-1 text-xs text-white/85 group-hover:text-[#ff5d55] transition-colors">
                  <span>Discuss in studio</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          ))}
        </div>

        {/* Red scroll progress bar at bottom */}
        <div className="mt-6 max-w-2xl mx-auto h-1 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#ff5d55] rounded-full transition-all duration-200"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
