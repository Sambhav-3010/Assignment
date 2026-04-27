"use client";

import Image from "next/image";
import { useState, useCallback } from "react";
import { 
  HiOutlineUser, 
  HiOutlineShieldCheck, 
  HiOutlineCog6Tooth, 
  HiOutlineChartBar, 
  HiOutlineGlobeAlt, 
  HiOutlineCube, 
  HiOutlineHandRaised,
  HiOutlineVideoCamera,
  HiOutlineComputerDesktop,
  HiOutlineDevicePhoneMobile,
  HiOutlineBolt,
  HiOutlineLockClosed,
  HiOutlineDocumentText,
  HiOutlineCheckCircle,
  HiOutlineChatBubbleLeftEllipsis,
  HiOutlineBriefcase,
  HiOutlineDocumentPlus,
  HiOutlineHeart
} from "react-icons/hi2";

import { engageSlides } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  user: HiOutlineUser,
  shield: HiOutlineShieldCheck,
  settings: HiOutlineCog6Tooth,
  chart: HiOutlineChartBar,
  globe: HiOutlineGlobeAlt,
  cube: HiOutlineCube,
  hand: HiOutlineHandRaised,
  "video-camera": HiOutlineVideoCamera,
  "desktop-computer": HiOutlineComputerDesktop,
  "device-mobile": HiOutlineDevicePhoneMobile,
  "lightning-bolt": HiOutlineBolt,
  "lock-closed": HiOutlineLockClosed,
  "document-text": HiOutlineDocumentText,
  "chart-bar": HiOutlineChartBar,
  "check-circle": HiOutlineCheckCircle,
  "chat-alt-2": HiOutlineChatBubbleLeftEllipsis,
  briefcase: HiOutlineBriefcase,
  "document-add": HiOutlineDocumentPlus,
  heart: HiOutlineHeart,
};

export function EngageSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isAnimating, setIsAnimating] = useState(false);
  const [arrowBounce, setArrowBounce] = useState<"left" | "right" | null>(
    null
  );

  const current = engageSlides[index];

  const goTo = useCallback(
    (dir: "left" | "right") => {
      if (isAnimating) return;
      setArrowBounce(dir);
      setDirection(dir);
      setIsAnimating(true);

      setTimeout(() => {
        setIndex((prev) =>
          dir === "right"
            ? (prev + 1) % engageSlides.length
            : (prev - 1 + engageSlides.length) % engageSlides.length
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
          Engage with your{" "}
          <span className="bg-gradient-to-r from-[#1f3d73] to-[#4a7dd4] bg-clip-text text-transparent">
            A.I. Companions
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-center text-lg text-[#586481]">
          Meet the intelligent companions that make campus life smarter, safer,
          and more immersive.
        </p>

        <div className="mx-auto mt-10 w-full max-w-[1100px]">
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Prev Arrow */}
            <button
              className={`group relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-full lg:flex ${
                arrowBounce === "left" ? "animate-bounce-arrow" : ""
              } neumorph transition-all duration-300 hover:shadow-[12px_12px_24px_#c5c5c8,-12px_-12px_24px_#ffffff]`}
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
                className="h-6 w-6 text-[#1f3d73] transition-transform duration-300 group-hover:-translate-x-1"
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
              className={`neumorph flex-1 overflow-hidden rounded-3xl transition-all duration-500 ${
                isAnimating ? "scale-[0.97] opacity-60" : "scale-100 opacity-100"
              }`}
            >
              <div className="grid lg:grid-cols-[1fr_1.2fr]">
                {/* Image Side */}
                <div className="relative flex flex-col justify-center min-h-[300px] overflow-hidden bg-gradient-to-br from-[#c8d8f0] to-[#a3b8db] lg:min-h-[420px] p-6 lg:p-8">
                  {/* Decorative shapes */}
                  <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#1f3d73]/10 blur-2xl" />
                  <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-[#4a7dd4]/15 blur-xl" />

                  {/* Companion name */}
                  <div className="relative z-10 mb-6 flex flex-col items-center text-center lg:items-start lg:text-left">
                    <h3 className="text-3xl font-bold text-[#1f3d73] lg:text-4xl">
                      {current.name}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-[#4a6a9e]">
                      {current.subtitle}
                    </p>
                  </div>

                  <div
                    className={`relative z-[1] flex items-center justify-center transition-all duration-500 ${
                      isAnimating
                        ? direction === "right"
                          ? "-translate-x-8 opacity-0"
                          : "translate-x-8 opacity-0"
                        : "translate-x-0 opacity-100"
                    }`}
                  >
                    <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border-4 border-[#3d70ba]/40 shadow-[0_8px_30px_rgba(31,61,115,0.2)]">
                      <Image
                        src={current.image}
                        alt={current.name}
                        width={600}
                        height={500}
                        sizes="(max-width: 1024px) 80vw, 400px"
                        className="h-auto w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Features Side */}
                <div className="bg-gradient-to-br from-[#1a3566] to-[#0d2240] p-8 lg:p-10 flex flex-col items-center text-center lg:items-start lg:text-left justify-center min-h-[460px] lg:min-h-[480px]">
                  <div
                    className={`grid gap-5 transition-all duration-500 ${
                      isAnimating
                        ? direction === "right"
                          ? "translate-x-8 opacity-0"
                          : "-translate-x-8 opacity-0"
                        : "translate-x-0 opacity-100"
                    }`}
                  >
                    {current.features.map((feature, i) => {
                      const IconComponent = iconMap[feature.iconType];
                      return (
                        <div
                          key={feature.title}
                          className="glass group rounded-2xl p-5 transition-all duration-300 hover:bg-white/20 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]"
                          style={{ animationDelay: `${i * 100}ms` }}
                        >
                          <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                              {IconComponent && (
                                <IconComponent className="h-6 w-6 text-white" />
                              )}
                            </span>
                            <div className="text-left">
                              <h4 className="text-lg font-bold text-white">
                                {feature.title}
                              </h4>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#c4d6f5]">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            <button
              className={`group relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-full lg:flex ${
                arrowBounce === "right" ? "animate-bounce-arrow" : ""
              } neumorph transition-all duration-300 hover:shadow-[12px_12px_24px_#c5c5c8,-12px_-12px_24px_#ffffff]`}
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

          {/* Dot indicators */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {engageSlides.map((slide, i) => (
              <button
                key={slide.name}
                type="button"
                aria-label={`Go to ${slide.name}`}
                onClick={() => {
                  if (i !== index) {
                    setDirection(i > index ? "right" : "left");
                    setIsAnimating(true);
                    setTimeout(() => {
                      setIndex(i);
                      setIsAnimating(false);
                    }, 400);
                  }
                }}
                className={`h-3 rounded-full transition-all duration-500 ${
                  i === index
                    ? "w-10 bg-gradient-to-r from-[#1f3d73] to-[#4a7dd4] shadow-[0_0_12px_rgba(74,125,212,0.5)]"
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
              aria-label="Previous companion"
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
              aria-label="Next companion"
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
