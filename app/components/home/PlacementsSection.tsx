"use client";

import Image from "next/image";

import { placementLogos } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function PlacementsSection() {
  // Duplicate logos array for seamless infinite scroll
  const logos = [...placementLogos, ...placementLogos];

  return (
    <section className="pb-12 sm:pb-16">
      <div className={`${containerClass} grid gap-6`}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-[#1f2e4a] to-[#274c95] bg-clip-text text-transparent">
            Placements
          </span>
        </h2>

        <div className="neumorph overflow-hidden rounded-3xl py-6 sm:py-8">
          {/* Marquee wrapper with edge fades */}
          <div className="relative">
            {/* Left fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#f0f0f3] to-transparent sm:w-32" />
            {/* Right fade */}
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#f0f0f3] to-transparent sm:w-32" />

            {/* Scrolling track */}
            <div className="flex animate-marquee items-center gap-16 hover:[animation-play-state:paused] sm:gap-20 lg:gap-24">
              {logos.map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="relative h-[48px] w-[140px] shrink-0 grayscale transition-all duration-400 hover:grayscale-0 sm:h-[56px] sm:w-[160px] lg:h-[60px] lg:w-[180px]"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    sizes="180px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
