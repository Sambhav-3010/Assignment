import Image from "next/image";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#274c95]/8 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-[#d3aa4a]/6 to-transparent blur-3xl" />

      <div className={`${containerClass} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]`}>
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#274c95]/20 bg-white/70 px-4 py-2 text-sm font-semibold text-[#274c95] backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-[#4ade80]">
              <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-[#4ade80] opacity-75" />
            </span>
            Now Enrolling for 2025-26
          </div>
          <h1 className="max-w-[10ch] text-5xl font-extrabold leading-[0.93] tracking-[-0.03em] text-[#1f2e4a] sm:text-6xl lg:text-[96px]">
            Asia&apos;s First{" "}
            <span className="bg-gradient-to-r from-[#274c95] to-[#4a7dd4] bg-clip-text text-transparent">
              AI
            </span>{" "}
            University
          </h1>
          <p className="mt-6 max-w-[38ch] text-lg font-medium leading-[1.5] text-[#4a5f82] lg:text-xl">
            Empowering tomorrow&apos;s leaders across diverse disciplines with
            quality education and advanced learning opportunities.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-xl bg-gradient-to-r from-[#1f3d73] to-[#274c95] px-7 py-3.5 font-bold text-white shadow-[0_8px_24px_rgba(31,61,115,0.3)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(31,61,115,0.45)] hover:-translate-y-0.5"
            >
              Explore Courses
            </button>
            <button
              type="button"
              className="rounded-xl border-2 border-[#274c95]/25 bg-white/60 px-7 py-3.5 font-bold text-[#1f3d73] backdrop-blur-sm transition-all duration-300 hover:border-[#274c95]/40 hover:bg-white/80 hover:-translate-y-0.5"
            >
              Virtual Tour
            </button>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[440px] w-full max-w-[480px] items-end justify-center sm:min-h-[520px] lg:min-h-[580px]">
          <div className="absolute inset-x-4 bottom-0 top-0 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#e8ecf4] to-[#d5dcea] shadow-[0_32px_64px_rgba(25,42,74,0.2)]">
            <Image
              src={asset("/assets/images/main/vinita-maam-bg.webp")}
              alt="Vinita Rohera"
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 440px"
              className="object-contain object-top"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
