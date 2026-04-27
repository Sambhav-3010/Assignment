"use client";

import Image from "next/image";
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
    <section className="bg-white py-16 lg:py-24">
      <div className={containerClass}>
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#16274d] sm:text-4xl lg:text-5xl mb-12 lg:mb-20">
          How our A.I. Systems Support our Students
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8 xl:gap-12">
          {/* Left Side: Robot Image */}
          <div className="w-full lg:w-[35%] flex justify-center xl:justify-start relative z-10">
            <Image 
              src="https://gandhinagaruniversity.online/assets/images/main/robot.webp"
              alt="A.I. Robot Support"
              width={500}
              height={600}
              className="object-contain max-h-[400px] lg:max-h-[500px] w-auto drop-shadow-2xl"
            />
          </div>

          {/* Right Side: Cards Grid */}
          <div className="w-full lg:w-[65%] grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 relative z-0">
            {supportCards.map((card, i) => {
              const IconComponent = cardIcons[i];
              return (
                <article
                  key={card.title}
                  className="rounded-2xl p-6 bg-gradient-to-br from-[#1f2d48] to-[#162236] border border-[#2d3f5e] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.2)] hover:border-[#425d8a]"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#162236] border border-[#2d3f5e] shadow-inner">
                    <IconComponent className="h-6 w-6 text-[#56bbf1]" />
                  </div>
                  <h3 className="text-[16px] font-bold text-white mb-2 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#b1c0d6]">
                    {card.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
