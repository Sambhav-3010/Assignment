"use client";

import Image from "next/image";
import { FaWindows, FaApple } from "react-icons/fa";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function OfflineSection() {
  return (
    <section className="bg-gradient-to-br from-[#1a3566] to-[#0d2240] py-14 text-white lg:py-20">
      <div className={`${containerClass} grid items-center gap-10 lg:grid-cols-2`}>
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h2 className="text-4xl font-extrabold leading-none sm:text-5xl lg:text-6xl">
            Download Our
            <br />
            <span className="bg-gradient-to-r from-[#f2cc62] to-[#f8e8a0] bg-clip-text text-transparent">
              Offline Software
            </span>
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg text-[#94b0df]">
            Keep learning even without internet connectivity. All features, AI
            labs, and classes made available offline.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-xl bg-gradient-to-br from-[#f6df8b] to-[#d5ad43] px-6 py-4 font-extrabold text-[#1f3767] shadow-[0_8px_24px_rgba(213,173,67,0.3)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(213,173,67,0.45)] hover:-translate-y-0.5"
            >
              <FaWindows className="h-5 w-5" />
              Download for Windows
            </button>
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-xl bg-gradient-to-br from-[#f6df8b] to-[#d5ad43] px-6 py-4 font-extrabold text-[#1f3767] shadow-[0_8px_24px_rgba(213,173,67,0.3)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(213,173,67,0.45)] hover:-translate-y-0.5"
            >
              <FaApple className="h-5 w-5" />
              Download for Mac
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-transform duration-500 hover:scale-[1.02]">
          <Image
            src={asset("/assets/images/offline_software/gandhinagar.webp")}
            alt="Offline software dashboard"
            width={1532}
            height={864}
            sizes="(max-width: 1024px) 92vw, 560px"
            className="h-auto w-full rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
