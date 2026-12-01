"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/UI/Reveal";
import { AnimatedCounter } from "@/components/UI/AnimatedCounter";

const highlights = [
  { value: "20+", countTo: 20, suffix: "+", label: "Years in Siliguri" },
  { value: "500+", countTo: 500, suffix: "+", label: "Homes completed" },
  { value: "One team", label: "From design to installation" },
  { value: "Aluminium & uPVC", label: "Window specialists" },
];

export default function AboutSection() {
  return (
    <section
      id="about-us"
      className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-ivory scroll-mt-24"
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
              Siliguri&apos;s trusted name in modern homes for over 20 years
            </h2>
            <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed max-w-xl font-normal">
              Status Bath &amp; Kitchen has been designing and fitting homes in Siliguri for more
              than two decades. One team handles your modular kitchen, wardrobes, and aluminium and
              uPVC windows. We measure your site, design to your space and lifestyle, and install
              everything ourselves with premium German and Austrian hardware. Hundreds of families
              across North Bengal trust us for spaces that look beautiful and last for years.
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
              alt="Architectural living space with slim-frame aluminium windows and sliding glass doors"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Reveal>
        </div>

        {/* Highlights Stats Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-white/85 backdrop-blur-xs border border-[#e6ddd2] shadow-[0_8px_28px_-14px_rgba(51,47,44,0.08)] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {highlights.map((item, idx) => (
            <Reveal key={item.label} variant="up" delay={idx * 75} className="space-y-1">
              <div className="text-xl sm:text-2xl font-medium text-[#332f2c] tracking-tight">
                {item.countTo !== undefined ? (
                  <AnimatedCounter target={item.countTo} suffix={item.suffix} />
                ) : (
                  item.value
                )}
              </div>
              <div className="text-xs sm:text-sm text-[#76716d]">
                {item.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

