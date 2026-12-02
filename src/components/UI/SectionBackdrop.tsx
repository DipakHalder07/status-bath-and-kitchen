import React from "react";
import Image from "next/image";

export type BackdropTone = "sand" | "ivory" | "espresso";

interface SectionBackdropProps {
  imageSrc: string;
  tone: BackdropTone;
  imageClassName?: string;
}

const scrimClasses: Record<BackdropTone, string> = {
  sand: "bg-gradient-to-b from-[#f8f3ec]/86 via-[#f3ebe1]/76 to-[#f6f0e8]/88",
  ivory: "bg-gradient-to-b from-white/88 via-[#fcf9f5]/78 to-white/90",
  espresso: "bg-gradient-to-b from-[#171311]/78 via-[#1d1815]/74 to-[#13100e]/88",
};

/**
 * Architectural background photograph layered softly behind a toned wash so
 * homepage sections feel textured and dimensional without sacrificing text contrast.
 */
export function SectionBackdrop({
  imageSrc,
  tone,
  imageClassName = "object-center",
}: SectionBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="100vw"
        quality={90}
        loading="lazy"
        className={`object-cover ${imageClassName}`}
      />
      <div className={`absolute inset-0 ${scrimClasses[tone]}`} />
    </div>
  );
}

