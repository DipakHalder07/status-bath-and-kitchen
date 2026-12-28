"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Clock,
  MessageSquare,
} from "lucide-react";
import Navbar from "@/components/Header/Navbar";
import MobileDrawer from "@/components/Header/MobileDrawer";
import Footer from "@/components/Footer/Footer";
import ConsultationModal from "@/components/Modals/ConsultationModal";
import Toast from "@/components/UI/Toast";
import { useCart } from "@/context/CartContext";
import { siteBrand } from "@/data/statusData";
import { Reveal } from "@/components/UI/Reveal";
import GoogleReviewCard from "@/components/Reviews/GoogleReviewCard";
import { buildFaqJsonLd, sanitizeJsonLd } from "@/lib/seo";

const contactFaqs = [
  {
    q: "Can I customize the color of the modular kitchen cabinets?",
    a: "Yes, Status Bath and Kitchen offers an extensive range of customization options for modular kitchen cabinet colors, textures, finishes (anti-fingerprint matte, high gloss acrylic, thermal laminate, and natural veneers), and internal cabinet shelf layouts.",
  },
  {
    q: "Are modular kitchens designed to optimize storage space?",
    a: "Yes, our modular kitchens are engineered to utilize every cubic inch with tandem drawer units, blind corner carousels, full-extension tall larders, and overhead bi-fold mechanisms tailored to your floorplan.",
  },
  {
    q: "What materials are used for the modular kitchen countertops?",
    a: "We fabricate and supply high-density quartz countertops, composite marble, sintered stone, and polished granite designed to resist thermal shock, knife scratches, and turmeric or oil staining from daily cooking.",
  },
  {
    q: "Can I get assistance with designing my modular kitchen layout?",
    a: "Yes! Our design consultants provide 3D layouts, laser on-site measurements, and ergonomic guidance to finalize your kitchen before manufacturing starts.",
  },
  {
    q: "Is there a warranty for modular kitchen components?",
    a: "Yes, our modular cabinetry comes with comprehensive warranty coverage across BWP marine core, edgebanding, and certified German and Austrian hardware.",
  },
];

const contactHeroSlides = [
  {
    id: "studio-kitchen-sign",
    src: "/images/gallery/kitchen-03.webp",
    alt: "Status Bath and Kitchen Experience Studio showroom modular kitchen on Sevoke Road, Siliguri",
    label: "Experience Studio · Modular Kitchens",
    objectPos: "object-[50%_42%]",
  },
  {
    id: "site-windows-living",
    src: "/images/site/look-living.jpg",
    alt: "Slim-frame System Aluminium sliding glass windows installed on site across Siliguri, North Bengal & Sikkim",
    label: "Site Installation · Windows & Doors",
    objectPos: "object-center",
  },
  {
    id: "studio-display-island",
    src: "/images/gallery/kitchen-16.webp",
    alt: "Anthracite shaker island showroom kitchen display at Status Bath and Kitchen Siliguri",
    label: "Experience Studio · Sevoke Road",
    objectPos: "object-[50%_46%]",
  },
  {
    id: "site-waw-casement",
    src: "/images/site/cat-waw-casement.jpg",
    alt: "WAW System Aluminium casement and bi-fold windows fitted on site",
    label: "Site Installation · WAW Windows",
    objectPos: "object-[50%_45%]",
  },
];

const queryProducts = [
  "Modular Kitchens",
  "WAW System Aluminium Windows",
  "Ambiiance uPVC Windows",
  "Wardrobes",
  "Glass Railings",
  "Appliances",
  "Insect Blinds",
];

export default function ContactPage() {
  const { showToast } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % contactHeroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    query: "",
    products: [] as string[],
  });

  const toggleProduct = (product: string) =>
    setFormData((prev) => ({
      ...prev,
      products: prev.products.includes(product)
        ? prev.products.filter((p) => p !== product)
        : [...prev.products, product],
    }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.email) {
      showToast("Please fill in all mandatory fields (*)");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast("Thank you! Your query has been submitted.");
    }, 1000);
  };

  const contactFaqJsonLd = buildFaqJsonLd(
    contactFaqs.map(({ q, a }) => ({ question: q, answer: a }))
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4a4541] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(contactFaqJsonLd) }}
      />
      {/* Top Header */}
      <Navbar forceSolid={true} onMobileMenuToggle={() => setIsMobileMenuOpen(true)} />

      <MobileDrawer isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="flex-1 w-full pt-28 sm:pt-36 pb-20">
        {/* 1. BREADCRUMBS */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
          <nav aria-label="Breadcrumb" className="py-4 text-[14px] text-[#76716d]">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-[#4a4541] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <span className="text-[#dcd7d0]">/</span>
              </li>
              <li className="font-medium text-[#4a4541]">Contact Us</li>
            </ol>
          </nav>
        </div>

        {/* 2. SLIDING STUDIO & SITE HERO BANNER WITH CORAL RED BADGE */}
        <div className="w-full relative h-56 sm:h-72 lg:h-[360px] overflow-hidden mb-10 bg-stone-950">
          {contactHeroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== activeSlide}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none ${
                idx === activeSlide
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover ${slide.objectPos}`}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/10 z-20 pointer-events-none" />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 h-full relative z-30 flex items-end justify-between pb-6 sm:pb-10 gap-4">
            <div className="sbk-hero-eyebrow">
              <h1 className="bg-[#ff5d55] !text-white font-medium text-2xl sm:text-3xl lg:text-[42px] leading-[46.2px] px-6 sm:px-8 py-3 sm:py-3.5 shadow-md inline-block">
                Contact Us
              </h1>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 bg-black/55 backdrop-blur-md border border-white/20 rounded-full pl-3.5 pr-2 py-1.5 text-white shadow-lg">
              <span
                key={contactHeroSlides[activeSlide].id}
                className="text-[11px] font-medium tracking-wide text-white/95 animate-in fade-in duration-300"
              >
                {contactHeroSlides[activeSlide].label}
              </span>
              <div className="flex items-center gap-1 pl-1 border-l border-white/20">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) => (prev - 1 + contactHeroSlides.length) % contactHeroSlides.length
                    )
                  }
                  aria-label="Previous showroom or site photo"
                  className="w-6 h-6 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % contactHeroSlides.length)
                  }
                  aria-label="Next showroom or site photo"
                  className="w-6 h-6 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TWO-COLUMN LAYOUT: FORM ON LEFT, DIRECT CONTACT & STUDIO ON RIGHT */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16">
            {/* LEFT COLUMN: FORM */}
            <Reveal variant="up" className="lg:col-span-8 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-medium text-[#4a4541] leading-[46.2px] tracking-tight">
                What are you looking for?
              </h2>

              <div className="pt-1">
                <strong className="text-[15px] font-medium text-[#4a4541] block mb-6">
                  We’re happy to contact you!
                </strong>

                {isSubmitted ? (
                  <div className="p-8 bg-[#fbf7f4] border border-[#dcd7d0] text-center space-y-3 animate-in fade-in">
                    <CheckCircle2 className="w-12 h-12 text-[#ff5d55] mx-auto" />
                    <h4 className="text-xl font-medium text-[#4a4541]">Inquiry Received</h4>
                    <p className="text-[14px] text-[#76716d] max-w-md mx-auto">
                      Thank you, {formData.name || "Customer"}. Your message has been received by our
                      Siliguri studio team.
                    </p>
                    <p className="text-xs text-[#76716d]">
                      Our team will reach out at <strong>{formData.mobile}</strong> or email{" "}
                      <strong>{formData.email}</strong> shortly.
                    </p>
                    <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={`https://wa.me/919832095793?text=${encodeURIComponent(
                          `*Contact Query - Status Bath & Kitchen*\n\n*Name:* ${formData.name || "Customer"}\n*Mobile:* ${formData.mobile}\n*Email:* ${formData.email}\n*City:* ${formData.city || "Siliguri"}\n*Interested in:* ${formData.products.join(", ") || "Not specified"}\n*Message:* ${formData.query || "-"}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold rounded-[20px_2px_2px_2px] transition-colors shadow-xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send to WhatsApp (+91 98320 95793)</span>
                      </a>
                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            name: "",
                            mobile: "",
                            email: "",
                            city: "",
                            query: "",
                            products: [],
                          });
                        }}
                        className="px-6 py-2.5 bg-[#4a4541] hover:bg-[#332f2c] text-white text-xs font-medium rounded-[20px_2px_2px_2px] transition-colors cursor-pointer"
                      >
                        Submit Another Query
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-[13px] font-normal text-[#76716d]">
                        Full name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border-b border-[#dcd7d0] py-2 text-base sm:text-[15px] text-[#4a4541] focus:border-[#ff5d55] focus:outline-hidden bg-transparent"
                      />
                    </div>

                    {/* Mobile Number */}
                    <div className="space-y-1">
                      <label className="block text-[13px] font-normal text-[#76716d]">
                        Mobile number *
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={formData.mobile}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            mobile: e.target.value.replace(/\D/g, ""),
                          })
                        }
                        className="w-full border-b border-[#dcd7d0] py-2 text-base sm:text-[15px] text-[#4a4541] focus:border-[#ff5d55] focus:outline-hidden bg-transparent"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-[13px] font-normal text-[#76716d]">
                        Email address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border-b border-[#dcd7d0] py-2 text-base sm:text-[15px] text-[#4a4541] focus:border-[#ff5d55] focus:outline-hidden bg-transparent"
                      />
                    </div>

                    {/* WhatsApp Checkbox */}
                    <div className="pt-1">
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          id="whatsapp-opt"
                          checked={whatsappOptIn}
                          onChange={(e) => setWhatsappOptIn(e.target.checked)}
                          className="w-4 h-4 mt-0.5 rounded-xs border-[#dcd7d0] text-[#ff5d55] focus:ring-[#ff5d55] cursor-pointer"
                        />
                        <label htmlFor="whatsapp-opt" className="text-[13px] text-[#4a4541] cursor-pointer">
                          <span className="font-medium block">Contact me on Whatsapp</span>
                          <span className="text-[11px] text-[#76716d] block">
                            Uncheck to opt-out of upcoming meetings and offer alerts
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* City / Location */}
                    <div className="space-y-1">
                      <label className="block text-[13px] font-normal text-[#76716d]">
                        City / Area
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Siliguri, Jalpaiguri, Darjeeling, Sikkim..."
                        className="status-input w-full border-b border-[#dcd7d0] py-2 text-base sm:text-[15px] text-[#4a4541] focus:border-[#ff5d55] focus:outline-hidden bg-transparent"
                      />
                    </div>

                    {/* Your Query */}
                    <fieldset className="space-y-3">
                      <legend className="block text-[13px] font-normal text-[#76716d]">
                        Your query * (tick the products you are interested in)
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                        {queryProducts.map((product) => (
                          <label
                            key={product}
                            className="flex items-center gap-2.5 py-1.5 text-[14px] text-[#4a4541] cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              name="products"
                              value={product}
                              checked={formData.products.includes(product)}
                              onChange={() => toggleProduct(product)}
                              className="w-4 h-4 shrink-0 rounded-xs border-[#dcd7d0] text-[#ff5d55] focus:ring-[#ff5d55] cursor-pointer"
                            />
                            <span>{product}</span>
                          </label>
                        ))}
                      </div>
                      <textarea
                        rows={3}
                        aria-label="Your query"
                        placeholder="Tell us more about what you need..."
                        required={formData.products.length === 0}
                        value={formData.query}
                        onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                        className="status-textarea w-full border-b border-[#dcd7d0] py-2 text-base sm:text-[15px] text-[#4a4541] focus:border-[#ff5d55] focus:outline-hidden bg-transparent resize-none"
                      />
                    </fieldset>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="status-btn-primary btn-brand-primary w-full sm:w-auto px-10 py-3.5 text-sm font-medium tracking-wide shadow-xs cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isSubmitting ? "Submitting..." : "Submit Query"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            {/* RIGHT COLUMN: DIRECT CONTACT & EXPERIENCE STUDIO */}
            <Reveal variant="up" delay={120} className="lg:col-span-4 space-y-6">
              <div className="status-card status-card-hover status-card-cream bg-[#fbf7f4] border border-[#dcd7d0] p-6 sm:p-8 space-y-6">
                <h4 className="font-medium text-[#4a4541] text-[18px]">
                  Reach our team directly
                </h4>

                <div className="space-y-5 text-[14px] text-[#4a4541]">
                  <div>
                    <div className="text-[12px] text-[#76716d] mb-0.5">Write to us on:</div>
                    <a
                      href={`mailto:${siteBrand.email}`}
                      className="font-medium text-[#4a4541] hover:text-[#ff5d55] break-all"
                    >
                      {siteBrand.email}
                    </a>
                  </div>

                  <div>
                    <div className="text-[12px] text-[#76716d] mb-0.5">Call our studio:</div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-[#4a4541]">
                      <a
                        href={siteBrand.phoneHref || "tel:+919832095793"}
                        className="hover:text-[#ff5d55]"
                      >
                        {siteBrand.phone}
                      </a>
                      <span aria-hidden="true" className="text-[#dcd7d0]">/</span>
                      <a
                        href={siteBrand.secondaryPhoneHref || "tel:+918945526470"}
                        className="hover:text-[#ff5d55]"
                      >
                        {siteBrand.secondaryPhone}
                      </a>
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] text-[#76716d] mb-0.5">WhatsApp us on:</div>
                    <a
                      href="https://wa.me/919832095793"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-emerald-700 hover:underline"
                    >
                      {siteBrand.phone}
                    </a>
                  </div>

                  {(siteBrand.social.instagram || siteBrand.social.facebook) && (
                    <div className="pt-2 border-t border-[#ece6de]">
                      <div className="text-[12px] text-[#76716d] mb-1.5">Follow us:</div>
                      <div className="flex items-center gap-4 text-[13px] font-medium">
                        {siteBrand.social.instagram && (
                          <a
                            href={siteBrand.social.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4a4541] hover:text-[#ff5d55] transition-colors inline-flex items-center gap-1"
                          >
                            <span>Instagram</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {siteBrand.social.facebook && (
                          <a
                            href={siteBrand.social.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4a4541] hover:text-[#ff5d55] transition-colors inline-flex items-center gap-1"
                          >
                            <span>Facebook</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Physical Showroom Studio Card */}
              <div className="status-card status-card-hover status-card-cream bg-[#fbf7f4] border border-[#dcd7d0] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#ff5d55]" />
                  <h4 className="font-medium text-[#4a4541] text-[18px]">
                    Experience Studio (Siliguri, North Bengal &amp; Sikkim)
                  </h4>
                </div>

                <p className="text-xs text-[#76716d] leading-relaxed">
                  {siteBrand.address}
                </p>

                <p className="text-xs text-[#4a4541] leading-relaxed font-medium">
                  Serving Full Siliguri, Matigara, Bagdogra, Jalpaiguri, Darjeeling, Kalimpong, Kurseong, Cooch Behar &amp; Sikkim.
                </p>

                <div className="text-xs text-[#76716d] flex items-center gap-2 pt-1 border-t border-[#dcd7d0]">
                  <Clock className="w-4 h-4 text-[#ff5d55] shrink-0" />
                  <span>{siteBrand.hours}</span>
                </div>

                <a
                  href={siteBrand.googleMapsUrl || "https://maps.app.goo.gl/dZLK9Ftxr3X9ogdX7"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="status-btn-dark w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[20px_2px_2px_2px] bg-[#4a4541] hover:bg-[#332f2c] text-white text-xs font-semibold shadow-xs"
                >
                  <span>Google My Business Profile &amp; Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Google Reviews QR Code & Direct Review Link */}
              <GoogleReviewCard variant="card" />
            </Reveal>
          </div>

          {/* 4. HOW CAN WE ASSIST YOU? (FAQ ACCORDION) */}
          <div id="faq" className="mt-20 pt-12 border-t border-[#dcd7d0] scroll-mt-24">
            <Reveal variant="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#4a4541] leading-tight mb-8">
                How can we assist you?
              </h2>
            </Reveal>

            <div className="border-t border-[#dcd7d0] divide-y divide-[#dcd7d0] max-w-4xl">
              {contactFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <Reveal key={idx} variant="up" delay={Math.min(idx * 45, 225)} className="py-4">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-[16px] font-medium text-[#4a4541] hover:text-[#ff5d55] transition-colors cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#76716d] transition-transform duration-300 ease-out shrink-0 ml-4 ${
                          isOpen ? "rotate-180 text-[#ff5d55]" : ""
                        }`}
                      />
                    </button>
                    <div className="sbk-accordion-panel" data-open={isOpen ? "true" : "false"}>
                      <div className="sbk-accordion-inner">
                        <p className="pt-3 text-[14px] text-[#76716d] leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Global Modals & Drawers */}
      <ConsultationModal />
      <Toast />

      {/* Footer */}
      <Footer />
    </div>
  );
}
