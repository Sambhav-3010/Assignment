import { placements } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function PlacementsSection() {
  return (
    <section className="pb-10">
      <div className={`${containerClass} grid gap-5`}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">Placements</h2>
        <div className="flex min-h-[110px] flex-wrap items-center justify-center gap-4 rounded-2xl bg-[#e7e3d8] p-5">
          {placements.map((company) => (
            <span
              key={company}
              className="rounded-full border border-[#d6d0bf] bg-white px-4 py-2 font-bold text-[#3e3f42]"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
