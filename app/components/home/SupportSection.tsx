import { supportCards } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function SupportSection() {
  return (
    <section className="bg-[#f3f4f6] py-14 lg:py-24">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">
          How our A.I. Systems Support our Students
        </h2>
        <div className="mt-7 grid items-center gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="aspect-[3/4] max-h-[470px] rounded-3xl bg-gradient-to-br from-[#fefefe] via-[#d9e3f5] to-[#bccae5]" />
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {supportCards.map((card) => (
              <article key={card.title} className="rounded-[10px] bg-[#1f3d73] p-3.5 text-white">
                <h3 className="text-base font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-[1.35] text-[#d7e4ff]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
