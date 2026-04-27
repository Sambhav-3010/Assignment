export function MosaicSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1400px] grid-cols-1 md:grid-cols-2">
      <div className="min-h-[260px] bg-gradient-to-br from-[#2b3a56] to-[#637ca9]" />
      <article className="grid min-h-[260px] content-center gap-3 bg-[#274c95] p-7 text-white sm:p-10">
        <h3 className="text-4xl font-semibold sm:text-5xl">Smart Learning</h3>
        <p className="max-w-[32ch] text-lg leading-[1.35] sm:text-xl">
          AI-enabled classrooms modernize education with personalized content,
          feedback, and adaptive learning pathways.
        </p>
      </article>
      <article className="grid min-h-[260px] content-center gap-3 bg-[#203f80] p-7 text-white sm:p-10">
        <h3 className="text-4xl font-semibold sm:text-5xl">Events</h3>
        <p className="max-w-[32ch] text-lg leading-[1.35] sm:text-xl">
          Workshops, hackathons, and innovation challenges nurture creativity,
          teamwork, and future-ready skills.
        </p>
      </article>
      <div className="min-h-[260px] bg-gradient-to-br from-[#7e8f66] to-[#3e5e3f]" />
    </section>
  );
}
