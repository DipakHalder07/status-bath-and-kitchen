"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { liveFaqs } from "@/data/statusData";
import { useCart } from "@/context/CartContext";
import { Reveal } from "@/components/UI/Reveal";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { openConsultation } = useCart();

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faqs" className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-sand border-t border-[#e7dfd5]">
      {/* Architectural blueprint texture & warm studio light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-grid opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[280px] rounded-full bg-white/55 blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* FAQ Section: How can we assist you? */}
        <div className="w-full">
          <Reveal variant="up">
            <div className="flex items-baseline justify-between gap-3 mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#332f2c] tracking-tight">
                How can we assist you?
              </h2>
              <button
                onClick={() => openConsultation("General Enquiry")}
                className="text-xs sm:text-sm font-normal text-[#332f2c] border-b border-[#332f2c] pb-0.5 hover:text-[#ff5d55] hover:border-[#ff5d55] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Ask a question
              </button>
            </div>
          </Reveal>

          <div className="w-full bg-white/85 backdrop-blur-xs rounded-2xl border border-[#e3dad0] shadow-[0_8px_28px_-14px_rgba(51,47,44,0.08)] px-5 sm:px-8 divide-y divide-[#ebe3d9]">
            {liveFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <Reveal key={index} variant="up" delay={Math.min(index * 45, 225)} className="py-5">
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between text-left group cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-medium text-[#4a4541] group-hover:text-[#ff5d55] transition-colors pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#76716d] shrink-0 transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-180 text-[#ff5d55]" : ""
                      }`}
                    />
                  </button>

                  <div className="sbk-accordion-panel" data-open={isOpen ? "true" : "false"}>
                    <div className="sbk-accordion-inner">
                      <div className="pt-4 text-sm text-[#76716d] leading-relaxed font-normal">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
