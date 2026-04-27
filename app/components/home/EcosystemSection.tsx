"use client";

import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function EcosystemSection() {
  return (
    <section className="bg-gradient-to-b from-[#f0f2f7] to-[#fdfdff] py-16 lg:py-28">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          A Seamless{" "}
          <span className="bg-gradient-to-r from-[#274c95] to-[#4a7dd4] bg-clip-text text-transparent">
            Smart Ecosystem
          </span>
        </h2>
        <p className="mx-auto mt-4 text-center text-lg text-[#55617c] sm:text-xl">
          Integrated Web Platform, Learning App &amp; AI Tools
        </p>

        <div className="relative mt-10 overflow-hidden rounded-[36px] border border-[#dfebff]/60 p-8 neumorph lg:p-12">
          <Image
            src={asset("/assets/images/main/bg.webp")}
            alt="Hexagon ecosystem background"
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover opacity-40"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_0.72fr_0.85fr]">
            <div className="relative mx-auto w-full max-w-[680px]">
              <div className="rounded-xl shadow-[0_20px_60px_rgba(31,61,115,0.15)] transition-transform duration-500 hover:scale-[1.02]">
                <Image
                  src={asset("/assets/images/main/laptop.webp")}
                  alt="Laptop showing campus platform"
                  width={1532}
                  height={864}
                  sizes="(max-width: 1024px) 92vw, 680px"
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[260px] lg:max-w-[300px]">
              <div className="rounded-[28px] shadow-[0_20px_60px_rgba(31,61,115,0.2)] transition-transform duration-500 hover:scale-[1.03]">
                <Image
                  src={asset("/assets/images/main/phone.webp")}
                  alt="Phone preview of learning app"
                  width={500}
                  height={882}
                  sizes="(max-width: 1024px) 45vw, 300px"
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="relative flex flex-col items-center gap-4 lg:items-start">
              {/* App Store Badge */}
              <button
                type="button"
                className="group flex w-full max-w-[280px] items-center gap-3 rounded-xl bg-black px-5 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:-translate-y-0.5"
              >
                <FaApple className="h-7 w-7 shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] font-medium uppercase leading-none tracking-wider opacity-80">
                    Download on the
                  </p>
                  <p className="text-lg font-semibold leading-tight">
                    App Store
                  </p>
                </div>
              </button>

              {/* Google Play Badge */}
              <button
                type="button"
                className="group flex w-full max-w-[280px] items-center gap-3 rounded-xl bg-black px-5 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:-translate-y-0.5"
              >
                <FaGooglePlay className="h-7 w-7 shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] font-medium uppercase leading-none tracking-wider opacity-80">
                    GET IT ON
                  </p>
                  <p className="text-lg font-semibold leading-tight">
                    Google Play
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
