"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/UI/Reveal";

interface DealsBannerProps {
  onDealClick?: (dealName: string) => void;
}

const features = [
  {
    id: "kitchens",
    eyebrow: "Modular Kitchens",
    title: "Designed around the way you cook",
    cta: "Explore kitchen ideas",
    image: "/images/gallery/kitchen-04.webp",
    alt: "Real Status Bath and Kitchen modular kitchen display with handleless taupe cabinetry, illuminated bi-fold units, and built-in chimney",
  },
  {
    id: "windows-railings",
    eyebrow: "WAW System Aluminium Windows",
    title: "Slim frames, acoustic calm & clear views",
    cta: "Explore window & railing ideas",
    image: "/images/site/cat-waw-casement.jpg",
    alt: "Modern living room with WAW System Aluminium casement and slide-fold glass windows opening to a green garden",
  },
];

export default function DealsBanner({ onDealClick }: DealsBannerProps) {
  return (
    <section className="status-section relative overflow-hidden w-full sbk-surface-ivory py-12 sm:py-16 lg:py-[76px]">
      {/* Architectural sand band & soft terracotta studio glow framing cards */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-44 bg-[#f6f1ea]/85 border-y border-[#ece3d8]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full bg-[#ff5d55]/[0.05] blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <Reveal key={feature.id} variant="up" delay={idx * 120}>
              <div
                className="group relative cursor-pointer rounded-md sm:rounded-lg overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 aspect-[16/10] bg-stone-900"
                onClick={() => {
                  if (onDealClick) onDealClick(feature.eyebrow);
                  const el = document.querySelector("#categories");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <img
                  src={feature.image}
                  alt={feature.alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/85" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-xs uppercase tracking-wider !text-white/90 block mb-1 font-medium">
                    {feature.eyebrow}
                  </span>
                  <h3 className="text-lg sm:text-2xl lg:text-[26px] font-medium leading-tight !text-white drop-shadow-sm">
                    {feature.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium !text-white border-b border-white pb-0.5 group-hover:!text-[#ff5d55] group-hover:border-[#ff5d55] transition-colors">
                    {feature.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
