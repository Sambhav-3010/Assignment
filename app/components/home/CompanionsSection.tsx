import Image from "next/image";

import { asset } from "../../lib/assets";
import { companionFeatures } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function CompanionsSection() {
  return (
    <section className="bg-[#213f75] py-12 text-white lg:py-20">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">
          Learn with Your <span className="text-[#f2cc62]">A.I. Companions</span>
        </h2>
        <div className="mt-7 grid items-center gap-4 lg:grid-cols-[auto_0.9fr_1.1fr_auto]">
          <button
            className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
            type="button"
            aria-label="Prev"
          >
            {"<"}
          </button>
          <div className="mx-auto w-[200px] overflow-hidden rounded-[14px] border-[5px] border-[#01030a]">
            <Image
              src={asset("/assets/images/main/anvii.webp")}
              alt="Anvii assistant"
              width={370}
              height={739}
              sizes="200px"
              className="h-auto w-full"
            />
          </div>
          <article>
            <h3 className="text-4xl font-semibold">Anvii</h3>
            <p className="mt-2 text-[#c8d7f8]">Research Assistant</p>
            <ul className="mt-4 grid list-disc gap-2 pl-5 text-[#d6e3ff]">
              {companionFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
          <button
            className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
            type="button"
            aria-label="Next"
          >
            {">"}
          </button>
        </div>
      </div>
    </section>
  );
}
