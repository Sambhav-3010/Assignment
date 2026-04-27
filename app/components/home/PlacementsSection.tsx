import Image from "next/image";

import { placementLogos } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function PlacementsSection() {
  return (
    <section className="pb-12 sm:pb-16">
      <div className={`${containerClass} grid gap-6`}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-[#1f2e4a] to-[#274c95] bg-clip-text text-transparent">
            Placements
          </span>
        </h2>
        <div className="neumorph overflow-hidden rounded-3xl py-8 sm:py-10">
          <div className="flex min-h-[140px] items-center justify-center gap-14 px-8 sm:gap-24 sm:px-16 lg:gap-32 lg:px-24">
            {placementLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="relative h-[80px] w-[200px] shrink-0 transition-all duration-300 hover:scale-110"
              >
                <Image
                  src={logo}
                  alt={`Placement partner ${index + 1}`}
                  fill
                  sizes="200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
