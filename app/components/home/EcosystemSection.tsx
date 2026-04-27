import Image from "next/image";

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
              <button
                type="button"
                className="group w-full max-w-[300px] rounded-2xl bg-gradient-to-r from-[#1f3d73] to-[#274c95] px-6 py-4 font-bold text-white shadow-[0_8px_24px_rgba(31,61,115,0.3)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(31,61,115,0.45)] hover:-translate-y-0.5"
              >
                <span className="flex items-center justify-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path d="M11.624 1.818a.6.6 0 01.752 0C16.832 5.09 19.5 8.4 19.5 12c0 4.142-3.358 7.5-7.5 7.5s-7.5-3.358-7.5-7.5c0-3.6 2.668-6.91 7.124-10.182z" />
                  </svg>
                  Download on App Store
                </span>
              </button>
              <button
                type="button"
                className="group w-full max-w-[300px] rounded-2xl border-2 border-[#274c95]/30 bg-white/70 px-6 py-4 font-bold text-[#1f3d73] backdrop-blur-sm transition-all duration-300 hover:border-[#274c95]/50 hover:bg-white/90 hover:-translate-y-0.5"
              >
                <span className="flex items-center justify-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                  </svg>
                  Get it on Google Play
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
