"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/UI/Reveal";

interface BrandPartner {
  name: string;
  logo: string;
  specialty: string;
}

const partnerBrands: BrandPartner[] = [
  {
    name: "WAW",
    logo: "/images/brands/waw.webp",
    specialty: "System Aluminium Windows",
  },
  {
    name: "Ambiiance",
    logo: "/images/brands/ambiiance.webp",
    specialty: "uPVC Windows",
  },
  {
    name: "Meshworkz",
    logo: "/images/brands/meshworkz.png",
    specialty: "Insect Blinds",
  },
  {
    name: "Hafele",
    logo: "/images/brands/hafele.svg",
    specialty: "Architectural Hardware",
  },
  {
    name: "Bosch",
    logo: "/images/brands/bosch.svg",
    specialty: "Built-In Appliances",
  },
  {
    name: "Siemens",
    logo: "/images/brands/siemens.svg",
    specialty: "Kitchen Appliances",
  },
  {
    name: "Greenply",
    logo: "/images/brands/greenply.webp",
    specialty: "Plywood & Boards",
  },
];

export default function BrandsSection() {
  return (
    <section
      id="brands"
      className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-ivory scroll-mt-24"
    >
      {/* Subtle architectural dot texture & warm studio ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-dots opacity-55" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-10 w-[400px] h-[400px] rounded-full bg-[#ff5d55]/[0.045] blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* Header */}
        <Reveal variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-[#ff5d55] uppercase tracking-wider block">
                Authorized Partners
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#332f2c] tracking-tight">
                Brands we work with
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#76716d] max-w-md font-normal">
              Moisture-resistant boards, precision hardware, fenestration systems, insect screens,
              and appliances integrated into every custom home we build.
            </p>
          </div>
        </Reveal>

        {/* 7 Brand Partner Logo Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          {partnerBrands.map((brand, idx) => (
            <Reveal key={brand.name} variant="scale" delay={idx * 55}>
              <div className="bg-white border border-[#e6e0d8] rounded-xl shadow-[0_2px_10px_-4px_rgba(51,47,44,0.05)] hover:-translate-y-1 hover:shadow-md hover:border-[#dcd7d0] transition-all duration-300 px-4 py-4 flex flex-col items-center justify-between text-center min-h-[124px]">
                <div className="relative w-full h-14 flex items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    sizes="160px"
                    className="object-contain p-0.5"
                  />
                </div>
                <span className="text-[11px] text-[#76716d] mt-2.5 leading-tight">
                  {brand.specialty}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

