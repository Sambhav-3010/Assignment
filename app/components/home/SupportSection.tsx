"use client";

import { HiOutlineAdjustmentsHorizontal, HiOutlineAcademicCap, HiOutlineChatBubbleLeftRight, HiOutlineUserGroup, HiOutlineRocketLaunch, HiOutlineBriefcase } from "react-icons/hi2";

import { supportCards } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

const cardIcons = [
  HiOutlineAdjustmentsHorizontal,
  HiOutlineAcademicCap,
  HiOutlineChatBubbleLeftRight,
  HiOutlineUserGroup,
  HiOutlineRocketLaunch,
  HiOutlineBriefcase,
];

export function SupportSection() {
  return (
    <section className="bg-gradient-to-b from-[#f0f2f7] to-[#e8ecf4] py-16 lg:py-28">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          How our{" "}
          <span className="bg-gradient-to-r from-[#274c95] to-[#4a7dd4] bg-clip-text text-transparent">
            A.I. Systems
          </span>{" "}
          Support our Students
        </h2>
        <p className="mx-auto mt-4 max-w-[55ch] text-center text-lg text-[#586481]">
          Discover the intelligent tools that empower every step of your
          academic journey.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {supportCards.map((card, i) => {
            const IconComponent = cardIcons[i];
            return (
              <article
                key={card.title}
                className="group neumorph rounded-2xl p-6 transition-all duration-300 hover:shadow-[12px_12px_24px_#c5c5c8,-12px_-12px_24px_#ffffff] hover:-translate-y-1"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1f3d73] to-[#274c95] shadow-[0_4px_12px_rgba(31,61,115,0.3)]">
                  <IconComponent className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1f2e4a]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5a6f8e]">
                  {card.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
