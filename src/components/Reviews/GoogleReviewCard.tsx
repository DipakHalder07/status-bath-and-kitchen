"use client";

import React, { useMemo } from "react";
import QRCode from "qrcode";
import { ExternalLink, Star } from "lucide-react";
import { siteBrand } from "@/data/statusData";

interface GoogleReviewCardProps {
  variant?: "banner" | "card";
}

const QUIET_ZONE = 2;

function buildQrSvgPath(url: string): { viewBox: string; path: string } {
  const qr = QRCode.create(url, { errorCorrectionLevel: "M" });
  const { size } = qr.modules;
  const total = size + QUIET_ZONE * 2;
  const segments: string[] = [];

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (qr.modules.get(row, col)) {
        segments.push(`M${col + QUIET_ZONE},${row + QUIET_ZONE}h1v1h-1z`);
      }
    }
  }

  return {
    viewBox: `0 0 ${total} ${total}`,
    path: segments.join(""),
  };
}

/** Displays a scannable Google Reviews QR code alongside a direct review link. */
export default function GoogleReviewCard({
  variant = "banner",
}: GoogleReviewCardProps) {
  const reviewUrl =
    siteBrand.googleReviewUrl ||
    siteBrand.googleMapsUrl ||
    "https://maps.app.goo.gl/dZLK9Ftxr3X9ogdX7";

  const { viewBox, path } = useMemo(() => buildQrSvgPath(reviewUrl), [reviewUrl]);

  const qrBadge = (
    <a
      href={reviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Scan or tap to open ${siteBrand.name} Google Reviews`}
      className="shrink-0 rounded-lg border border-[#e3dad0] bg-white p-2 shadow-xs hover:border-[#ff5d55] transition-colors"
    >
      <svg
        viewBox={viewBox}
        shapeRendering="crispEdges"
        role="img"
        aria-label={`QR code linking directly to ${siteBrand.name} on Google Reviews`}
        className={variant === "banner" ? "w-20 h-20 sm:w-24 sm:h-24 block" : "w-24 h-24 block"}
      >
        <rect width="100%" height="100%" fill="#ffffff" />
        <path d={path} fill="#1e1b18" />
      </svg>
    </a>
  );

  const starsRow = (
    <div className="inline-flex items-center gap-1 text-[#f59e0b]" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-current" />
      ))}
    </div>
  );

  if (variant === "card") {
    return (
      <div className="status-card status-card-hover status-card-cream bg-[#fbf7f4] border border-[#dcd7d0] p-6 sm:p-8 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            {starsRow}
            <h4 className="font-medium text-[#4a4541] text-[18px]">
              Review Us on Google
            </h4>
            <p className="text-xs text-[#76716d] leading-relaxed">
              Scan the QR code with your phone camera or tap below to read and post a Google Review.
            </p>
          </div>
          {qrBadge}
        </div>

        <a
          href={reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="status-btn-outline w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[20px_2px_2px_2px] border border-[#4a4541] bg-white hover:bg-[#4a4541] text-[#4a4541] hover:text-white text-xs font-semibold transition-colors"
        >
          <span>Open Google Reviews</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="mt-8 sm:mt-10 rounded-xl border border-[#e3dad0] bg-white/90 backdrop-blur-xs p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_10px_28px_-18px_rgba(33,27,23,0.18)]">
      <div className="flex items-center gap-4 sm:gap-5">
        {qrBadge}
        <div className="space-y-1">
          {starsRow}
          <h3 className="text-base sm:text-lg font-medium text-[#332f2c] tracking-tight">
            Visited Status Bath &amp; Kitchen? Share your review on Google
          </h3>
          <p className="text-xs sm:text-sm text-[#76716d] max-w-xl leading-relaxed">
            Scan the QR code with your camera or tap the link to go straight to our Google Reviews page.
          </p>
        </div>
      </div>

      <a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="status-btn-outline shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-[#4a4541] bg-white hover:bg-[#4a4541] text-[#4a4541] hover:text-white text-xs sm:text-sm font-medium transition-colors"
      >
        <span>Google Reviews</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

