"use client";

import { testimonials } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function TestimonialsSection() {
  // Duplicate for seamless loop
  const row1 = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice().reverse(), ...testimonials.slice().reverse()];

  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#1a3566] to-[#0b1f3d] py-16 text-white lg:py-24">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Loved by Learners Who{" "}
          <span className="bg-gradient-to-r from-[#f3cf6e] to-[#e8b83a] bg-clip-text text-transparent">
            Think About the Future
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[55ch] text-center text-lg text-[#94b0df]">
          Hear from the students whose lives have been transformed by our
          AI-powered campus experience.
        </p>
      </div>

      {/* Marquee Row 1 - moves left */}
      <div className="relative mt-12">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#1a3566] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#1a3566] to-transparent" />

        <div className="flex animate-marquee gap-6 hover:[animation-play-state:paused]">
          {row1.map((item, i) => (
            <article
              key={`row1-${i}`}
              className="group w-[280px] sm:w-[320px] lg:w-[380px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.06] p-5 lg:p-6 backdrop-blur-md transition-all duration-300 hover:border-[#f3cf6e]/30 hover:bg-white/[0.12] hover:shadow-[0_8px_32px_rgba(243,207,110,0.12)]"
            >
              {/* Stars */}
              <div className="flex gap-1 text-[#f3cf6e]">
                {[...Array(5)].map((_, s) => (
                  <svg
                    key={s}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>

              <p className="mt-4 text-[14px] lg:text-[15px] leading-relaxed text-[#c8d9f5]">
                &ldquo;{item.text}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2a5291] to-[#4a7dd4] text-sm font-bold text-white">
                  {item.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{item.author}</p>
                  <p className="text-xs text-[#94b0df]">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 - moves right */}
      <div className="relative mt-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#142d57] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#142d57] to-transparent" />

        <div className="flex animate-marquee-reverse gap-6 hover:[animation-play-state:paused]">
          {row2.map((item, i) => (
            <article
              key={`row2-${i}`}
              className="group w-[280px] sm:w-[320px] lg:w-[380px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.06] p-5 lg:p-6 backdrop-blur-md transition-all duration-300 hover:border-[#f3cf6e]/30 hover:bg-white/[0.12] hover:shadow-[0_8px_32px_rgba(243,207,110,0.12)]"
            >
              <div className="flex gap-1 text-[#f3cf6e]">
                {[...Array(5)].map((_, s) => (
                  <svg
                    key={s}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>

              <p className="mt-4 text-[14px] lg:text-[15px] leading-relaxed text-[#c8d9f5]">
                &ldquo;{item.text}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2a5291] to-[#4a7dd4] text-sm font-bold text-white">
                  {item.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{item.author}</p>
                  <p className="text-xs text-[#94b0df]">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
