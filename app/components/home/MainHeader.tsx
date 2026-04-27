"use client";

import Image from "next/image";
import { useState } from "react";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function MainHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-white/20 bg-white/80 shadow-[0_8px_32px_rgba(16,36,74,0.08)] backdrop-blur-xl">
      <div className={`${containerClass} flex min-h-[82px] items-center justify-between py-3`}>
        <a className="inline-flex items-center" href="#">
          <Image
            src={asset("/assets/images/brand/gu/logo-dark.png")}
            alt="Gandhinagar University"
            width={290}
            height={64}
            priority
            className="h-11 w-auto sm:h-13"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-7">
          <nav className="flex items-center gap-7 text-base font-semibold text-[#2f3f5f]">
            <a
              href="#"
              className="relative transition-colors duration-200 hover:text-[#274c95] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#274c95] after:transition-all after:duration-300 hover:after:w-full"
            >
              Departments
            </a>
            <a
              href="#"
              className="relative transition-colors duration-200 hover:text-[#274c95] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#274c95] after:transition-all after:duration-300 hover:after:w-full"
            >
              Blogs
            </a>
          </nav>

          <div className="flex items-center gap-3 border-l border-[#2f3f5f]/20 pl-7">
            <button
              className="rounded-xl border-2 border-[#274c95]/20 bg-transparent px-5 py-2.5 font-bold text-[#1f3d73] transition-all duration-300 hover:border-[#274c95]/40 hover:bg-[#274c95]/5"
              type="button"
            >
              Login
            </button>
            <button
              className="rounded-xl bg-linear-to-r from-[#1f3d73] to-[#274c95] px-5 py-2.5 font-bold text-white shadow-[0_4px_14px_rgba(31,61,115,0.25)] transition-all duration-300 hover:shadow-[0_8px_20px_rgba(31,61,115,0.35)] hover:-translate-y-0.5"
              type="button"
            >
              Register
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="lg:hidden rounded-lg p-2 text-[#1f3d73] transition-colors hover:bg-[#274c95]/10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <div className="relative h-7 w-7 overflow-hidden">
            <HiOutlineBars3
              className={`absolute inset-0 h-7 w-7 transition-all duration-300 ${isMobileMenuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
            />
            <HiOutlineXMark
              className={`absolute inset-0 h-7 w-7 transition-all duration-300 ${isMobileMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`absolute left-0 top-[82px] flex w-full flex-col gap-5 border-b border-[#274c95]/10 bg-white/95 px-6 pb-6 pt-5 shadow-[0_16px_32px_rgba(16,36,74,0.1)] backdrop-blur-md lg:hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${isMobileMenuOpen
          ? "translate-y-0 opacity-100 visible pointer-events-auto"
          : "-translate-y-4 opacity-0 invisible pointer-events-none"
          }`}
      >
        <nav className="flex flex-col gap-4 text-base font-semibold text-[#2f3f5f]">
          <a href="#" className="transition-colors hover:text-[#274c95]">
            Departments
          </a>
          <a href="#" className="transition-colors hover:text-[#274c95]">
            Blogs
          </a>
        </nav>
        <div className="flex flex-col gap-3 border-t border-[#2f3f5f]/10 pt-4">
          <button
            className="w-full rounded-xl border-2 border-[#274c95]/20 bg-transparent px-5 py-3 font-bold text-[#1f3d73] transition-all duration-300 hover:border-[#274c95]/40 hover:bg-[#274c95]/5"
            type="button"
          >
            Login
          </button>
          <button
            className="w-full rounded-xl bg-gradient-to-r from-[#1f3d73] to-[#274c95] px-5 py-3 font-bold text-white shadow-[0_4px_14px_rgba(31,61,115,0.25)] transition-all duration-300 hover:shadow-[0_8px_20px_rgba(31,61,115,0.35)] hover:-translate-y-0.5"
            type="button"
          >
            Register
          </button>
        </div>
      </div>
    </header>
  );
}
