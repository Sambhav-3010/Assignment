"use client";

import Image from "next/image";
import { useState, useCallback } from "react";
import { HiOutlineCheckBadge } from "react-icons/hi2";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

const companions = [
  {
    name: "Anvii",
    subtitle: "Research Assistant",
    image: "https://gandhinagaruniversity.online/assets/images/main/anvii.webp",
    features: [
      "Literature Review: Identifies and organizes relevant studies.",
      "Data Analysis: Extracts insights from large datasets.",
      "Collaborative Research: Streamlines collaboration and resource sharing.",
      "Plagiarism Detection: Ensures authenticity by preventing plagiarism.",
    ],
  },
  {
    name: "Avyuktaa",
    subtitle: "Virtual Labs",
    image: "https://gandhinagaruniversity.online/assets/images/bestiu/avyuktaa.webp",
    features: [
      "Fully Implemented Virtual Labs: Provides realistic virtual labs for conducting experiments and simulations.",
      "Cross-Device Accessibility: Accessible on mobile phones, tablets, and computers.",
      "Enhanced Learning Engagement: Facilitates interactive learning through immersive simulations, making complex experiments more accessible and engaging.",
    ],
  },
  {
    name: "Baani",
    subtitle: "A.I. Evaluator",
    image: "https://gandhinagaruniversity.online/assets/images/main/baani.webp",
    features: [
      "Proctored Environment: Ensures a secure and controlled testing environment.",
      "Question Paper Generation: Creates question papers for periodic assessments and continuous evaluations.",
      "Adaptive Assessments: Adjusts question difficulty in real-time based on student responses.",
      "Automated Grading: Streamlines grading for objective questions.",
    ],
  },
  {
    name: "Padma",
    subtitle: "A.I. Placement Training (With Interviewer and Resume Builder)",
    image: "https://gandhinagaruniversity.online/assets/images/gu/padma.webp",
    features: [
      "Interactive Interview Preparation: Engages students in simulated interviews, offering feedback in real-time.",
      "Comprehensive Career Guidance: Provides career advice, and networking opportunities to support professional growth.",
      "Professional Resume Builder: Assists in creating industry-standard resumes using real job ads, ensuring alignment with current market demands.",
    ],
  },
];

export function CompanionsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isAnimating, setIsAnimating] = useState(false);
  const [arrowBounce, setArrowBounce] = useState<"left" | "right" | null>(
    null
  );
  const current = companions[index];

  const goTo = useCallback(
    (dir: "left" | "right") => {
      if (isAnimating || companions.length <= 1) return;
      setArrowBounce(dir);
      setDirection(dir);
      setIsAnimating(true);

      setTimeout(() => {
        setIndex((prev) =>
          dir === "right"
            ? (prev + 1) % companions.length
            : (prev - 1 + companions.length) % companions.length
        );
        setIsAnimating(false);
        setArrowBounce(null);
      }, 400);
    },
    [isAnimating]
  );

  return (
    <section className="bg-gradient-to-br from-[#1a3566] to-[#0d2240] py-16 text-white lg:py-24">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Learn with Your{" "}
          <span className="bg-gradient-to-r from-[#f2cc62] to-[#f8e8a0] bg-clip-text text-transparent">
            A.I. Companions
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[55ch] text-center text-lg text-[#94b0df]">
          AI-powered research partners that enhance your academic journey with
          intelligent insights.
        </p>

        <div className="mx-auto mt-10 w-full max-w-[1000px]">
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Prev Arrow */}
            <button
              className={`group hidden h-14 w-14 shrink-0 items-center justify-center rounded-full lg:flex ${arrowBounce === "left" ? "animate-bounce-arrow" : ""
                } neumorph-dark transition-all duration-300 hover:shadow-[8px_8px_20px_rgba(5,15,40,0.6),-8px_-8px_20px_rgba(50,90,160,0.35)]`}
              type="button"
              aria-label="Previous companion"
              onClick={() => goTo("left")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-6 w-6 text-[#94b0df] transition-transform duration-300 group-hover:-translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            {/* Card */}
            <div
              className={`flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-md transition-all duration-500 ${isAnimating ? "scale-[0.97] opacity-60" : "scale-100 opacity-100"
                }`}
            >
              <div className="grid items-center lg:grid-cols-2">
                {/* Device Image */}
                <div
                  className={`flex items-center justify-center bg-gradient-to-br from-[#1e3a6e] to-[#162d54] p-8 transition-all duration-500 min-h-[350px] ${isAnimating
                      ? direction === "right"
                        ? "-translate-x-4 opacity-0"
                        : "translate-x-4 opacity-0"
                      : "translate-x-0 opacity-100"
                    }`}
                >
                  <div className="relative w-full max-w-[400px] flex justify-center drop-shadow-2xl">
                    <Image
                      src={current.image}
                      alt={`${current.name} assistant`}
                      width={500}
                      height={400}
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="h-auto w-full object-contain max-h-[350px]"
                    />
                  </div>
                </div>

                {/* Info */}
                <div
                  className={`flex flex-col items-center text-center lg:items-start lg:text-left p-8 lg:p-10 transition-all duration-500 ${isAnimating
                      ? direction === "right"
                        ? "translate-x-4 opacity-0"
                        : "-translate-x-4 opacity-0"
                      : "translate-x-0 opacity-100"
                    }`}
                >
                  <h3 className="text-3xl lg:text-4xl font-bold">{current.name}</h3>
                  <p className="mt-2 text-lg font-semibold text-[#94b0df]">
                    {current.subtitle}
                  </p>
                  <ul className="mt-6 grid gap-4">
                    {current.features.map((feature, i) => (
                      <li
                        key={i}
                        className="glass flex items-start gap-3 rounded-xl p-4 text-[#d6e3ff] transition-all duration-300 hover:bg-white/15 text-[14px] lg:text-[15px] text-left w-full"
                      >
                        <HiOutlineCheckBadge className="mt-0.5 h-6 w-6 shrink-0 text-[#f2cc62]" />
                        <span dangerouslySetInnerHTML={{ __html: feature.replace(/^([^:]+):/, '<strong>$1:</strong>') }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            <button
              className={`group hidden h-14 w-14 shrink-0 items-center justify-center rounded-full lg:flex ${arrowBounce === "right" ? "animate-bounce-arrow" : ""
                } neumorph-dark transition-all duration-300 hover:shadow-[8px_8px_20px_rgba(5,15,40,0.6),-8px_-8px_20px_rgba(50,90,160,0.35)]`}
              type="button"
              aria-label="Next companion"
              onClick={() => goTo("right")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-6 w-6 text-[#94b0df] transition-transform duration-300 group-hover:translate-x-1"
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

      {/* Mobile arrows */}
      <div className="mt-5 flex justify-center gap-4 lg:hidden">
        <button
          className={`flex h-12 w-12 items-center justify-center rounded-full ${arrowBounce === "left" ? "animate-bounce-arrow" : ""
            } neumorph-dark`}
          type="button"
          aria-label="Previous companion"
          onClick={() => goTo("left")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="h-5 w-5 text-[#94b0df]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </button>
        <button
          className={`flex h-12 w-12 items-center justify-center rounded-full ${arrowBounce === "right" ? "animate-bounce-arrow" : ""
            } neumorph-dark`}
          type="button"
          aria-label="Next companion"
          onClick={() => goTo("right")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="h-5 w-5 text-[#94b0df]"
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
    </section>
  );
}
