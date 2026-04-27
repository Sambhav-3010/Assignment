import { testimonials } from "../../lib/home-data";
import { containerClass } from "../../lib/styles";

export function TestimonialsSection() {
  return (
    <section className="bg-gradient-to-b from-[#1f3b6d] to-[#0f2f5b] py-12 text-white lg:py-20">
      <div className={containerClass}>
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">
          Loved by Learners Who Think About the Future
        </h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item}
              className="rounded-[10px] border border-[#b1ccfa38] bg-[#8cace32e] p-4"
            >
              <p className="text-[#dce8ff]">{item}</p>
              <span className="mt-2 block text-sm font-bold text-[#f3cf6e]">
                Student Voice
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
