import Image from "next/image";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function MainHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/20 bg-white/80 shadow-[0_8px_32px_rgba(16,36,74,0.08)] backdrop-blur-xl">
      <div
        className={`${containerClass} flex min-h-[82px] flex-wrap items-center justify-center gap-5 py-3 lg:flex-nowrap lg:justify-between`}
      >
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

        <div className="flex items-center gap-3">
          <button
            className="rounded-xl border-2 border-[#274c95]/20 bg-transparent px-5 py-2.5 font-bold text-[#1f3d73] transition-all duration-300 hover:border-[#274c95]/40 hover:bg-[#274c95]/5"
            type="button"
          >
            Login
          </button>
          <button
            className="rounded-xl bg-gradient-to-r from-[#1f3d73] to-[#274c95] px-5 py-2.5 font-bold text-white shadow-[0_4px_14px_rgba(31,61,115,0.25)] transition-all duration-300 hover:shadow-[0_8px_20px_rgba(31,61,115,0.35)] hover:-translate-y-0.5"
            type="button"
          >
            Register
          </button>
        </div>
      </div>
    </header>
  );
}
