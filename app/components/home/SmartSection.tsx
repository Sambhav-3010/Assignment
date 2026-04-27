"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

import { smartSlides } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function SmartSection() {
  const [smartIndex, setSmartIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isAnimating, setIsAnimating] = useState(false);
  const [arrowBounce, setArrowBounce] = useState<"left" | "right" | null>(
    null
  );
  const currentSmart = smartSlides[smartIndex];

  const goTo = useCallback(
    (dir: "left" | "right") => {
      if (isAnimating) return;
      setArrowBounce(dir);
      setDirection(dir);
      setIsAnimating(true);

      setTimeout(() => {
        setSmartIndex((prev) =>
          dir === "right"
            ? (prev + 1) % smartSlides.length
            : (prev - 1 + smartSlides.length) % smartSlides.length
        );
        setIsAnimating(false);
        setArrowBounce(null);
      }, 400);
    },
    [isAnimating]
  );

  return (
    <section className="bg-gradient-to-b from-[#f0f2f7] to-[#e8ecf4] py-16 lg:py-24">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Everything You Need,{" "}
          <span className="bg-gradient-to-r from-[#d3aa4a] to-[#f0d080] bg-clip-text text-transparent">
            Smarter Than Ever
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-center text-lg text-[#586481]">
          Explore a fully connected campus experience where smart classrooms
          adapt to your pace.
        </p>

        <div className="mx-auto mt-10 w-full max-w-[1150px]">
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Prev Arrow */}
            <button
              className={`group hidden h-14 w-14 shrink-0 items-center justify-center rounded-full lg:flex ${
                arrowBounce === "left" ? "animate-bounce-arrow" : ""
              } neumorph transition-all duration-300 hover:shadow-[12px_12px_24px_#c5c5c8,-12px_-12px_24px_#ffffff]`}
              type="button"
              aria-label="Previous slide"
              onClick={() => goTo("left")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-6 w-6 text-[#1f3d73] transition-transform duration-300 group-hover:-translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            {/* Content Card */}
            <div
              className={`neumorph flex-1 overflow-hidden rounded-3xl transition-all duration-500 flex flex-col min-h-[500px] sm:min-h-[400px] lg:min-h-[450px] ${
                isAnimating ? "scale-[0.97] opacity-60" : "scale-100 opacity-100"
              }`}
            >
              <div className="grid lg:grid-cols-[1.15fr_1fr] flex-1">
                {/* Image */}
                <div
                  className={`flex items-center justify-center overflow-hidden transition-all duration-500 ${
                    isAnimating
                      ? direction === "right"
                        ? "-translate-x-4 opacity-0"
                        : "translate-x-4 opacity-0"
                      : "translate-x-0 opacity-100"
                  }`}
                >
                  <Image
                    src={currentSmart.image}
                    alt={currentSmart.title}
                    width={800}
                    height={450}
                    sizes="(max-width: 1024px) 92vw, 520px"
                    className="h-auto w-full"
                  />
                </div>

                {/* Text */}
                <div
                  className={`flex flex-col justify-center items-center text-center lg:items-start lg:text-left p-8 lg:p-10 transition-all duration-500 ${
                    isAnimating
                      ? direction === "right"
                        ? "translate-x-4 opacity-0"
                        : "-translate-x-4 opacity-0"
                      : "translate-x-0 opacity-100"
                  }`}
                >
                  <h3 className="text-3xl font-bold text-[#d3aa4a] sm:text-4xl lg:text-[2.75rem]">
                    {currentSmart.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-[#42516f]">
                    {currentSmart.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            <button
              className={`group hidden h-14 w-14 shrink-0 items-center justify-center rounded-full lg:flex ${
                arrowBounce === "right" ? "animate-bounce-arrow" : ""
              } neumorph transition-all duration-300 hover:shadow-[12px_12px_24px_#c5c5c8,-12px_-12px_24px_#ffffff]`}
              type="button"
              aria-label="Next slide"
              onClick={() => goTo("right")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-6 w-6 text-[#1f3d73] transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>

          {/* Dots */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {smartSlides.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Go to ${slide.title}`}
                onClick={() => {
                  if (i !== smartIndex) {
                    setDirection(i > smartIndex ? "right" : "left");
                    setIsAnimating(true);
                    setTimeout(() => {
                      setSmartIndex(i);
                      setIsAnimating(false);
                    }, 400);
                  }
                }}
                className={`h-3 rounded-full transition-all duration-500 ${
                  i === smartIndex
                    ? "w-10 bg-gradient-to-r from-[#d3aa4a] to-[#f0d080] shadow-[0_0_12px_rgba(211,170,74,0.5)]"
                    : "w-3 bg-[#c5cee0] hover:bg-[#8a9bc0]"
                }`}
              />
            ))}
          </div>

          {/* Mobile arrows */}
          <div className="mt-5 flex justify-center gap-4 lg:hidden">
            <button
              className={`flex h-12 w-12 items-center justify-center rounded-full ${
                arrowBounce === "left" ? "animate-bounce-arrow" : ""
              } neumorph`}
              type="button"
              aria-label="Previous slide"
              onClick={() => goTo("left")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-5 w-5 text-[#1f3d73]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              className={`flex h-12 w-12 items-center justify-center rounded-full ${
                arrowBounce === "right" ? "animate-bounce-arrow" : ""
              } neumorph`}
              type="button"
              aria-label="Next slide"
              onClick={() => goTo("right")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-5 w-5 text-[#1f3d73]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
