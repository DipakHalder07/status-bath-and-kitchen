"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/UI/Reveal";
import { AnimatedCounter } from "@/components/UI/AnimatedCounter";

const highlights = [
  { value: "20+", countTo: 20, suffix: "+", label: "Years across Siliguri, North Bengal & Sikkim" },
  { value: "3000+", countTo: 3000, suffix: "+", label: "Homes completed" },
  { value: "One team", label: "From design to installation" },
  { value: "After-sale service", label: "Dedicated post-installation support" },
];

export default function AboutSection() {
  return (
    <section
      id="about-us"
      className="status-section relative overflow-hidden py-9 sm:py-12 lg:py-14 sbk-surface-ivory scroll-mt-24"
    >
      {/* Subtle architectural background texture & warm studio light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-dots opacity-65" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#ff5d55]/[0.05] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 w-[400px] h-[400px] rounded-full bg-[#e9dccb]/45 blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: About Copy & CTA */}
          <Reveal variant="up" className="lg:col-span-6 space-y-4">
            <span className="text-xs font-medium text-[#ff5d55] uppercase tracking-wider block">
              About Status
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#332f2c] tracking-tight leading-snug">
              Trusted across Siliguri, North Bengal &amp; Sikkim for over 20 years
            </h2>
            <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed max-w-xl font-normal">
              Status Bath &amp; Kitchen has been designing and fitting homes across full Siliguri,
              North Bengal &amp; Sikkim for more than two decades. One team handles your modular
              kitchen, wardrobes, and System Aluminium and uPVC windows. We measure your site and
              design to your space and lifestyle across Siliguri, Jalpaiguri, Darjeeling, Kalimpong,
              Cooch Behar, Sikkim &amp; beyond. We continue to lead the way in innovation — our
              products match the highest quality standards to bring modern aesthetics and smart
              functionality together.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="group status-btn-outline inline-flex items-center gap-2 px-6 py-2.5 rounded-md border border-[#4a4541] bg-white hover:bg-[#4a4541] text-[#4a4541] hover:text-white font-medium text-xs sm:text-sm transition-all"
              >
                <span>Know more about us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Right: Showroom Interior Image */}
          <Reveal
            variant="scale"
            delay={120}
            className="lg:col-span-6 relative aspect-[16/10] rounded-lg overflow-hidden bg-stone-100 shadow-xs group"
          >
            <Image
              src="/images/site/look-living.jpg"
              alt="Architectural living space with slim-frame System Aluminium windows and sliding glass doors"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Reveal>
        </div>

        {/* Highlights Stats Strip (matching /about clean hairline divider layout with compact spacing) */}
        <div className="mt-8 pt-6 border-t border-[#dcd7d0] grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {highlights.map((item, idx) => (
            <Reveal key={item.label} variant="up" delay={idx * 75} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-medium text-[#ff5d55] tracking-tight">
                {item.countTo !== undefined ? (
                  <AnimatedCounter target={item.countTo} suffix={item.suffix} />
                ) : (
                  item.value
                )}
              </div>
              <div className="text-xs sm:text-sm text-[#4a4541] font-medium">
                {item.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

