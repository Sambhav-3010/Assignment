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
    <section className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className={containerClass}>
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#16274d] sm:text-4xl lg:text-5xl mb-12 lg:mb-20">
          How our A.I. Systems Support our Students
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Left Side: Robot Image */}
          <div className="w-full lg:w-2/5 flex justify-center lg:justify-end relative">
            <div className="relative animate-float">
              <Image
                src="https://gandhinagaruniversity.online/assets/images/main/robot.webp"
                alt="A.I. Robot Support"
                width={460}
                height={560}
                className="object-contain w-full max-w-[320px] lg:max-w-[400px] xl:max-w-[460px] mix-blend-multiply"
              />
            </div>
          </div>

          {/* Right Side: Cards Grid */}
          <div className="w-full lg:w-3/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {supportCards.map((card, i) => {
              const IconComponent = cardIcons[i];
              return (
                <article
                  key={card.title}
                  className="rounded-2xl p-5 bg-[#162236] border border-[#2a3d5c] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#3d5a85] group"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3050] border border-[#2d4568]">
                    <IconComponent className="h-5 w-5 text-[#56bbf1] group-hover:text-[#7dcef7] transition-colors duration-200" />
                  </div>
                  <h3 className="text-[15px] font-bold text-white mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#8faabf]">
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