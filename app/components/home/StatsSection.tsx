import { stats } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function StatsSection() {
  return (
    <section className="pb-12 pt-4 sm:pb-16">
      <div
        className={`${containerClass} grid gap-4 rounded-3xl bg-gradient-to-br from-[#1f3d73] via-[#274c95] to-[#1a3566] p-6 text-white shadow-[0_20px_50px_rgba(31,61,115,0.25)] sm:grid-cols-2 lg:grid-cols-4 lg:p-10`}
      >
        {stats.map((item, i) => (
          <article
            key={item.label}
            className={`group relative text-center transition-all duration-300 ${
              i < stats.length - 1
                ? "lg:border-r lg:border-white/15"
                : ""
            }`}
          >
            <h3 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
              {item.value}
            </h3>
            <p className="mt-2 text-lg font-medium text-[#b8ccef] sm:text-xl">
              {item.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
