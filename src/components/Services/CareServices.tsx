"use client";

import React from "react";
import { ArrowRight, PencilRuler, Ruler, Wrench, LifeBuoy, type LucideIcon } from "lucide-react";
import { careServicesList } from "@/data/statusData";
import { useCart } from "@/context/CartContext";
import { Reveal } from "@/components/UI/Reveal";
import { SectionBackdrop } from "@/components/UI/SectionBackdrop";

const icons: Record<string, LucideIcon> = {
  consultation: PencilRuler,
  measurement: Ruler,
  installation: Wrench,
  support: LifeBuoy,
};

export default function CareServices() {
  const { openConsultation } = useCart();

  return (
    <section
      id="care-services"
      className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-espresso text-white"
    >
      {/* Dark fluted timber interior photo backdrop + blueprint grid & ambient studio lights */}
      <SectionBackdrop imageSrc="/images/site/cur-k-dark.jpg" tone="espresso" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-grid-dark opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-28 -right-16 w-[460px] h-[460px] rounded-full bg-[#ff5d55]/[0.12] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 w-[400px] h-[400px] rounded-full bg-[#e3c19d]/[0.08] blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* Header */}
        <Reveal variant="up">
          <div className="flex items-center justify-between mb-6 sm:mb-8 gap-4">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium !text-white tracking-tight">
              How it works
            </h2>
            <button
              type="button"
              onClick={() => openConsultation("Book a consultation")}
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-normal !text-white/90 border-b border-white/50 pb-0.5 hover:!text-[#ff5d55] hover:border-[#ff5d55] transition-colors cursor-pointer shrink-0"
            >
              <span>Book a consultation</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>

        {/* 4-Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {careServicesList.map((service, idx) => {
            const Icon = icons[service.icon] ?? Wrench;
            return (
              <Reveal key={service.id} variant="up" delay={idx * 80} className="h-full">
                <div
                  className="status-card status-card-hover h-full bg-white/95 backdrop-blur-xs rounded-xl p-6 sm:p-8 border border-white/15 hover:border-[#ff5d55] shadow-[0_20px_42px_-16px_rgba(0,0,0,0.45)] flex flex-col justify-between text-center group cursor-pointer"
                  onClick={() => openConsultation(service.title)}
                >
                  <div>
                    {/* Step Icon */}
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#f5f0ea] text-[#ff5d55] group-hover:bg-[#ff5d55] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-7 h-7" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-medium text-[#4a4541] mb-2 group-hover:text-[#ff5d55] transition-colors">
                      {service.step ? (
                        <>
                          <span className="text-[#ff5d55]">{service.step} &middot; </span>
                          {service.title}
                        </>
                      ) : (
                        service.title
                      )}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4">
                    <span className="text-sm font-medium text-[#4a4541] border-b border-[#4a4541] pb-0.5 group-hover:text-[#ff5d55] group-hover:border-[#ff5d55] transition-colors">
                      {service.cta || "Enquire now"}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
