import Image from "next/image";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function HeroSection() {
  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <div className={`${containerClass} grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]`}>
        <div>
          <h1 className="max-w-[10ch] text-5xl font-semibold leading-[0.93] tracking-[-0.02em] text-[#1f2e4a] sm:text-6xl lg:text-[92px]">
            Asia&apos;s First AI University
          </h1>
          <p className="mt-5 max-w-[32ch] text-lg font-semibold leading-[1.35] text-[#1f2e4a] lg:text-[1.28rem]">
            Empowering tomorrow&apos;s leaders across diverse disciplines with
            quality education and advanced learning opportunities.
          </p>
        </div>

        <div className="relative mx-auto flex min-h-[420px] w-full max-w-[460px] items-end justify-center sm:min-h-[500px] lg:min-h-[560px]">
          <div className="absolute inset-x-4 bottom-0 top-0 overflow-hidden rounded-[28px] bg-[#ececef] shadow-[0_24px_40px_rgba(25,42,74,0.18)]">
            <Image
              src={asset("/assets/images/main/vinita-maam-bg.webp")}
              alt="Vinita Rohera"
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 420px"
              className="object-contain object-top"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
