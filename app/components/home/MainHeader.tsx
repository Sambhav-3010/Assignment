import Image from "next/image";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function MainHeader() {
  return (
    <header className="sticky top-0 z-20 bg-white/95 shadow-[0_10px_24px_rgba(16,36,74,0.08)] backdrop-blur">
      <div
        className={`${containerClass} flex min-h-[78px] flex-wrap items-center justify-center gap-4 py-3 lg:flex-nowrap lg:justify-between`}
      >
        <a className="inline-flex items-center" href="#">
          <Image
            src={asset("/assets/images/brand/gu/logo-dark.png")}
            alt="Gandhinagar University"
            width={290}
            height={64}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </a>

        <nav className="flex items-center gap-6 text-base font-semibold text-[#2f3f5f]">
          <a href="#">Departments</a>
          <a href="#">Blogs</a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="rounded-[10px] bg-[#18376a] px-5 py-2.5 font-bold text-white"
            type="button"
          >
            Login
          </button>
          <button
            className="rounded-[10px] bg-[#1f3d73] px-5 py-2.5 font-bold text-white"
            type="button"
          >
            Register
          </button>
        </div>
      </div>
    </header>
  );
}
