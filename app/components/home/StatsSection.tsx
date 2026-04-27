import { stats } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function StatsSection() {
  return (
    <section className="pb-10 pt-3 sm:pb-14">
      <div
        className={`${containerClass} grid gap-4 rounded-3xl bg-gradient-to-br from-[#274c95] to-[#1f3d73] p-5 text-white sm:grid-cols-2 lg:grid-cols-4 lg:p-8`}
      >
        {stats.map((item) => (
          <article key={item.label} className="text-center">
            <h3 className="text-4xl font-bold lg:text-[2.3rem]">{item.value}</h3>
            <p className="mt-1 text-[1.35rem] sm:text-[1.5rem] lg:text-[1.65rem]">
              {item.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
