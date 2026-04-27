import { containerClass } from "../../lib/styles";

export function EngageSection() {
  return (
    <section className="bg-[#f3f4f6] py-14 lg:py-20">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">
          Engage with your A.I. Companions
        </h2>
        <div className="mx-auto mt-6 grid w-full max-w-[980px] items-center gap-3 lg:grid-cols-[auto_1.1fr_1fr_auto]">
          <button
            className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
            type="button"
            aria-label="Prev"
          >
            {"<"}
          </button>
          <div className="min-h-[220px] rounded-xl border-2 border-[#71b0ff] bg-gradient-to-br from-[#afb8c7] to-[#5a6475] lg:rounded-r-none" />
          <article className="min-h-[220px] rounded-xl bg-[#25478a] p-6 text-white lg:rounded-l-none">
            <h3 className="text-4xl font-semibold">Iraaj</h3>
            <p className="mt-1 font-bold text-[#dbe6ff]">Helpful Humanoid</p>
            <ul className="mt-4 grid list-disc gap-2 pl-5 leading-[1.35]">
              <li>Interactive student guidance for campus information.</li>
              <li>Real-time campus safety analysis and response.</li>
              <li>Operational support for day-to-day campus services.</li>
            </ul>
          </article>
          <button
            className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
            type="button"
            aria-label="Next"
          >
            {">"}
          </button>
        </div>
      </div>
    </section>
  );
}
