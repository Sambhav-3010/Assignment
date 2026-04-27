"use client";

import { HiOutlineAcademicCap } from "react-icons/hi2";

export function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-[#1a3566] via-[#274c95] to-[#1a3566] px-4 py-3 text-center text-[13px] font-medium text-white sm:text-sm lg:text-base">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
        <p className="font-bold leading-snug text-center">
          <HiOutlineAcademicCap className="mr-1.5 inline-block h-5 w-5 -mt-1 animate-pulse" />
          Embark on Your Career Journey at Gandhinagar University.
        </p>
        <a
          className="inline-flex items-center shrink-0 gap-1 rounded-full bg-white/15 px-3 py-1 text-xs sm:text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/25"
          href="#"
        >
          Enquire Now
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="h-3 w-3 sm:h-3.5 sm:w-3.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
