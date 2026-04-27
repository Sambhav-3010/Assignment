import Image from "next/image";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function OfflineSection() {
  return (
    <section className="bg-gradient-to-br from-[#27426f] to-[#1c3158] py-10 text-white lg:py-16">
      <div className={`${containerClass} grid items-center gap-8 lg:grid-cols-2`}>
        <div>
          <h2 className="text-4xl font-semibold leading-none sm:text-6xl">
            Download Our
            <br />
            <span className="text-[#dbb451]">Offline Software</span>
          </h2>
          <p className="mt-4 max-w-[44ch] text-[#d7e4ff]">
            Keep learning even without internet connectivity. All features, AI
            labs, and classes made available offline.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              className="rounded-[10px] bg-gradient-to-br from-[#f6df8b] to-[#d5ad43] px-4 py-3 font-extrabold text-[#1f3767]"
            >
              Download for Windows
            </button>
            <button
              type="button"
              className="rounded-[10px] bg-gradient-to-br from-[#f6df8b] to-[#d5ad43] px-4 py-3 font-extrabold text-[#1f3767]"
            >
              Download for Mac
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[18px] border-4 border-[#7e8da8] bg-[#e6eefc] p-1.5">
          <Image
            src={asset("/assets/images/offline_software/gandhinagar.webp")}
            alt="Offline software dashboard"
            width={1532}
            height={864}
            sizes="(max-width: 1024px) 92vw, 560px"
            className="h-auto w-full rounded-[10px]"
          />
        </div>
      </div>
    </section>
  );
}
