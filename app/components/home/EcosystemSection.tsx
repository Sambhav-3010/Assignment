import Image from "next/image";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function EcosystemSection() {
  return (
    <section className="bg-gradient-to-b from-[#f4f6fc] to-[#fdfdff] py-14 lg:py-24">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">
          A Seamless Smart Ecosystem
        </h2>
        <p className="mt-3 text-center text-lg text-[#55617c] sm:text-xl">
          Integrated Web Platform, Learning App
        </p>
        <div className="relative mt-8 overflow-hidden rounded-[30px] border-2 border-[#dfebff] bg-[#ececef] p-6 lg:p-9">
          <Image
            src={asset("/assets/images/main/bg.webp")}
            alt="Hexagon ecosystem background"
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover"
          />

          <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[1.25fr_0.72fr_0.85fr]">
            <div className="relative mx-auto w-full max-w-[650px]">
              <Image
                src={asset("/assets/images/main/laptop.webp")}
                alt="Laptop showing campus platform"
                width={1532}
                height={864}
                sizes="(max-width: 1024px) 92vw, 650px"
                className="h-auto w-full"
              />
            </div>

            <div className="relative mx-auto w-full max-w-[250px] lg:max-w-[280px]">
              <Image
                src={asset("/assets/images/main/phone.webp")}
                alt="Phone preview of learning app"
                width={500}
                height={882}
                sizes="(max-width: 1024px) 45vw, 280px"
                className="h-auto w-full"
              />
            </div>

            <div className="relative flex flex-col items-center gap-3 lg:items-start">
              <button
                type="button"
                className="w-full max-w-[280px] rounded-[10px] bg-[#1f3d73] px-5 py-3 font-bold text-white"
              >
                Download on App Store
              </button>
              <button
                type="button"
                className="w-full max-w-[280px] rounded-[10px] bg-[#1f3d73] px-5 py-3 font-bold text-white"
              >
                Get it on Google Play
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
