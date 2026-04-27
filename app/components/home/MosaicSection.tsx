import Image from "next/image";

import { asset } from "../../lib/assets";

export function MosaicSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1900px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <article className="group relative min-h-[320px] overflow-hidden lg:min-h-[400px]">
        <Image
          src={asset("/assets/images/main/grid1.webp")}
          alt="Smart learning"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f3d]/80 via-[#0f1f3d]/40 to-transparent transition-all duration-500 group-hover:from-[#0f1f3d]/90" />
        <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white sm:p-10">
          <h3 className="text-4xl font-bold lg:text-5xl">Smart Learning</h3>
          <p className="mt-3 max-w-[32ch] text-lg leading-[1.4] text-white/90">
            Our classrooms use AI to modernize education, tailoring content to
            individual learning styles and providing real-time feedback.
          </p>
        </div>
      </article>

      <article className="grid min-h-[320px] content-center gap-4 bg-gradient-to-br from-[#1f3d73] to-[#274c95] p-8 text-white sm:p-10 lg:min-h-[400px]">
        <h3 className="text-4xl font-bold lg:text-5xl">Events</h3>
        <p className="max-w-[32ch] text-lg leading-[1.4] text-white/85">
          GU hosts events that foster out-of-class growth and prepare students
          for an AI-driven future through workshops, hackathons, and
          innovation challenges.
        </p>
      </article>

      <article className="group relative min-h-[320px] overflow-hidden lg:min-h-[400px]">
        <Image
          src={asset("/assets/images/main/grid2.webp")}
          alt="Campus events"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f3d]/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </article>

      <article className="grid min-h-[320px] content-center gap-4 bg-gradient-to-br from-[#274c95] to-[#1a3566] p-8 text-white sm:p-10 lg:col-span-1 lg:min-h-[400px]">
        <h3 className="text-4xl font-bold lg:text-5xl">A.I. Campus</h3>
        <p className="max-w-[32ch] text-lg leading-[1.4] text-white/85">
          Our AI-driven campus integrates advanced technology to create a
          seamless, efficient, and innovative environment across academics and
          career preparation.
        </p>
      </article>

      <article className="group relative min-h-[320px] overflow-hidden md:col-span-2 lg:col-span-2 lg:min-h-[400px]">
        <Image
          src={asset("/assets/images/main/grid3.webp")}
          alt="AI campus building"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f3d]/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </article>
    </section>
  );
}
