"use client";

import Image from "next/image";
import { useState } from "react";

import { smartSlides } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function SmartSection() {
  const [smartIndex, setSmartIndex] = useState(0);
  const currentSmart = smartSlides[smartIndex];

  const prevSmart = () => {
    setSmartIndex((prev) => (prev - 1 + smartSlides.length) % smartSlides.length);
  };

  const nextSmart = () => {
    setSmartIndex((prev) => (prev + 1) % smartSlides.length);
  };

  return (
    <section className="bg-[#f3f4f6] py-14 lg:py-20">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">
          Everything You Need, Smarter Than Ever
        </h2>
        <p className="mx-auto mt-3 max-w-[70ch] text-center text-[#586481]">
          Explore a fully connected campus experience where smart classrooms
          adapt to your pace.
        </p>
        <div className="mx-auto mt-8 grid w-full max-w-[900px] items-center gap-3 lg:grid-cols-[auto_1.1fr_1fr_auto]">
          <button
            className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
            type="button"
            aria-label="Prev"
            onClick={prevSmart}
          >
            {"<"}
          </button>
          <div className="overflow-hidden rounded-[22px] border-[5px] border-[#3d70ba]">
            <Image
              src={currentSmart.image}
              alt={currentSmart.title}
              width={800}
              height={450}
              sizes="(max-width: 1024px) 92vw, 520px"
              className="h-auto w-full"
            />
          </div>
          <article>
            <h3 className="text-3xl font-semibold text-[#d3aa4a] sm:text-4xl">
              {currentSmart.title}
            </h3>
            <p className="mt-3 text-[#42516f]">{currentSmart.description}</p>
          </article>
          <button
            className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
            type="button"
            aria-label="Next"
            onClick={nextSmart}
          >
            {">"}
          </button>
        </div>
      </div>
    </section>
  );
}
