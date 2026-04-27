import Image from "next/image";

const container = "mx-auto w-[92vw] max-w-[1200px]";

export default function Home() {
  const stats = [
    { value: "2546+", label: "Students" },
    { value: "15 Acre", label: "Infrastructure" },
    { value: "175+", label: "Consultancy" },
    { value: "95+", label: "Courses" },
  ];

  const placements = [
    "IndusInd Bank",
    "Infosys",
    "TCS",
    "Accenture",
    "Wipro",
    "Capgemini",
  ];

  const companionFeatures = [
    "Literature Review: Identifies and organizes relevant studies.",
    "Data Analysis: Extracts insights from large datasets.",
    "Collaborative Research: Streamlines collaboration and resource sharing.",
    "Plagiarism Detection: Ensures authenticity by preventing plagiarism.",
  ];

  const testimonials = [
    "My presentation and communication skills developed by hosting several events under GIT's E-cell, Techfest and Cultural fest.",
    "Whatever I am today, whatever I have achieved, is due to GIIT and its faculties.",
    "GIIT provides excellent opportunities for mastering technical skills.",
    "Got opportunities to lead and represent at multiple cultural and technical events.",
    "Proud to be part of GIIT Techfest team and enhance technical abilities.",
    "The college environment helped me become confident and future ready.",
  ];

  const supportCards = [
    {
      title: "Adaptive Learning Tools",
      body: "Personalized learning paths tailored to strengths and goals.",
    },
    {
      title: "Intelligent Tutoring System",
      body: "Instant support and concept clarity with smart tutoring.",
    },
    {
      title: "24/7 Virtual Assistance",
      body: "Always-on support for queries, resources, and academics.",
    },
    {
      title: "Virtual Mentorship",
      body: "Connect with professionals and mentors on your path.",
    },
    {
      title: "Innovation Boost",
      body: "Encourages creativity through challenges and practical work.",
    },
    {
      title: "Placements Assistance",
      body: "Prepare for interviews and discover relevant opportunities.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#1e2a44]">
      <div className="bg-[#1f3d73] px-4 py-3 text-center text-sm font-bold text-white sm:text-base">
        Embark on Your Career Journey at Gandhinagar University.
        <a className="ml-1 underline" href="#">
          Enquire Now!
        </a>
      </div>

      <header className="sticky top-0 z-20 bg-white/95 shadow-[0_10px_24px_rgba(16,36,74,0.08)] backdrop-blur">
        <div
          className={`${container} flex min-h-[78px] flex-wrap items-center justify-center gap-4 py-3 lg:flex-nowrap lg:justify-between`}
        >
          <a className="inline-flex items-center" href="#">
            <Image
              src="https://gandhinagaruniversity.online/assets/images/brand/gu/logo-dark.png"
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

      <main>
        <section className="py-6 sm:py-8 lg:py-10">
          <div className={`${container} grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]`}>
            <div>
              <h1 className="max-w-[10ch] text-5xl font-semibold leading-[0.93] tracking-[-0.02em] text-[#1f2e4a] sm:text-6xl lg:text-[92px]">
                Asia&apos;s First AI University
              </h1>
              <p className="mt-5 max-w-[32ch] text-lg font-semibold leading-[1.35] text-[#1f2e4a] lg:text-[1.28rem]">
                Empowering tomorrow&apos;s leaders across diverse disciplines with
                quality education and advanced learning opportunities.
              </p>
            </div>

            <div className="relative mx-auto flex min-h-[420px] w-full max-w-[460px] items-end justify-center sm:min-h-[500px] lg:min-h-[560px]">
              <div className="absolute inset-x-4 bottom-0 top-0 overflow-hidden rounded-[28px] bg-[#ececef] shadow-[0_24px_40px_rgba(25,42,74,0.18)]">
                <Image
                  src="https://gandhinagaruniversity.online/assets/images/main/vinita-maam-bg.webp"
                  alt="Vinita Rohera"
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 420px"
                  className="object-contain object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="pb-10 pt-3 sm:pb-14">
          <div
            className={`${container} grid gap-4 rounded-3xl bg-gradient-to-br from-[#274c95] to-[#1f3d73] p-5 text-white sm:grid-cols-2 lg:grid-cols-4 lg:p-8`}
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

        <section className="pb-10">
          <div className={`${container} grid gap-5`}>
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

        <section className="mx-auto grid w-full max-w-[1400px] grid-cols-1 md:grid-cols-2">
          <div className="min-h-[260px] bg-gradient-to-br from-[#2b3a56] to-[#637ca9]" />
          <article className="grid min-h-[260px] content-center gap-3 bg-[#274c95] p-7 text-white sm:p-10">
            <h3 className="text-4xl font-semibold sm:text-5xl">Smart Learning</h3>
            <p className="max-w-[32ch] text-lg leading-[1.35] sm:text-xl">
              AI-enabled classrooms modernize education with personalized
              content, feedback, and adaptive learning pathways.
            </p>
          </article>
          <article className="grid min-h-[260px] content-center gap-3 bg-[#203f80] p-7 text-white sm:p-10">
            <h3 className="text-4xl font-semibold sm:text-5xl">Events</h3>
            <p className="max-w-[32ch] text-lg leading-[1.35] sm:text-xl">
              Workshops, hackathons, and innovation challenges nurture
              creativity, teamwork, and future-ready skills.
            </p>
          </article>
          <div className="min-h-[260px] bg-gradient-to-br from-[#7e8f66] to-[#3e5e3f]" />
        </section>

        <section className="bg-gradient-to-b from-[#f4f6fc] to-[#fdfdff] py-14 lg:py-24">
          <div className={container}>
            <h2 className="text-center text-4xl font-semibold sm:text-5xl">
              A Seamless Smart Ecosystem
            </h2>
            <p className="mt-3 text-center text-lg text-[#55617c] sm:text-xl">
              Integrated Web Platform, Learning App
            </p>
            <div className="relative mt-8 overflow-hidden rounded-[30px] border-2 border-[#dfebff] bg-[#ececef] p-6 lg:p-9">
              <Image
                src="https://gandhinagaruniversity.online/assets/images/main/bg.webp"
                alt="Hexagon ecosystem background"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover"
              />

              <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[1.25fr_0.72fr_0.85fr]">
                <div className="relative mx-auto w-full max-w-[650px]">
                  <Image
                    src="https://gandhinagaruniversity.online/assets/images/main/laptop.webp"
                    alt="Laptop showing campus platform"
                    width={1532}
                    height={864}
                    sizes="(max-width: 1024px) 92vw, 650px"
                    className="h-auto w-full"
                  />
                </div>

                <div className="relative mx-auto w-full max-w-[250px] lg:max-w-[280px]">
                  <Image
                    src="https://gandhinagaruniversity.online/assets/images/main/phone.webp"
                    alt="Phone preview of learning app"
                    width={500}
                    height={882}
                    sizes="(max-width: 1024px) 45vw, 280px"
                    className="h-auto w-full"
                  />
                </div>

                <div className="relative flex flex-col items-center gap-3 lg:items-start">
                  <button
                    type="button"
                    className="w-full max-w-[280px] rounded-[10px] bg-[#1f3d73] px-5 py-3 font-bold text-white"
                  >
                    Download on App Store
                  </button>
                  <button
                    type="button"
                    className="w-full max-w-[280px] rounded-[10px] bg-[#1f3d73] px-5 py-3 font-bold text-white"
                  >
                    Get it on Google Play
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-[#27426f] to-[#1c3158] py-10 text-white lg:py-16">
          <div className={`${container} grid items-center gap-8 lg:grid-cols-2`}>
            <div>
              <h2 className="text-4xl font-semibold leading-none sm:text-6xl">
                Download Our
                <br />
                <span className="text-[#dbb451]">Offline Software</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[#d7e4ff]">
                Keep learning even without internet connectivity. All features,
                AI labs, and classes made available offline.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  className="rounded-[10px] bg-gradient-to-br from-[#f6df8b] to-[#d5ad43] px-4 py-3 font-extrabold text-[#1f3767]"
                >
                  Download for Windows
                </button>
                <button
                  type="button"
                  className="rounded-[10px] bg-gradient-to-br from-[#f6df8b] to-[#d5ad43] px-4 py-3 font-extrabold text-[#1f3767]"
                >
                  Download for Mac
                </button>
              </div>
            </div>

            <div className="rounded-[18px] border-4 border-[#7e8da8] bg-[#e6eefc] p-3">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-[#f8fbff] to-[#dbe8ff]" />
            </div>
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-14 lg:py-20">
          <div className={container}>
            <h2 className="text-center text-4xl font-semibold sm:text-5xl">
              Everything You Need, Smarter Than Ever
            </h2>
            <p className="mx-auto mt-3 max-w-[70ch] text-center text-[#586481]">
              Explore a fully connected campus experience where smart classrooms
              adapt to your pace.
            </p>
            <div className="mx-auto mt-8 grid w-full max-w-[900px] items-center gap-3 lg:grid-cols-[auto_1.1fr_1fr_auto]">
              <button
                className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
                type="button"
                aria-label="Prev"
              >
                {"<"}
              </button>
              <div className="min-h-[206px] rounded-[22px] border-[5px] border-[#3d70ba] bg-gradient-to-br from-[#4b617f] to-[#151b27]" />
              <article>
                <h3 className="text-3xl font-semibold text-[#d3aa4a] sm:text-4xl">
                  Smart Class
                </h3>
                <p className="mt-3 text-[#42516f]">
                  Our Smart Class solution integrates AI-driven features into the
                  LMS, helping teachers create refined content and students
                  learn with better focus.
                </p>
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

        <section className="bg-[#213f75] py-12 text-white lg:py-20">
          <div className={container}>
            <h2 className="text-center text-4xl font-semibold sm:text-5xl">
              Learn with Your <span className="text-[#f2cc62]">A.I. Companions</span>
            </h2>
            <div className="mt-7 grid items-center gap-4 lg:grid-cols-[auto_0.9fr_1.1fr_auto]">
              <button
                className="hidden h-10 w-10 rounded-full bg-white text-lg font-extrabold text-[#26406d] shadow-[0_8px_20px_rgba(17,44,92,0.14)] lg:block"
                type="button"
                aria-label="Prev"
              >
                {"<"}
              </button>
              <div className="mx-auto aspect-[9/16] w-[200px] rounded-[14px] border-[5px] border-[#01030a] bg-gradient-to-b from-white to-[#eff4ff]" />
              <article>
                <h3 className="text-4xl font-semibold">Anvii</h3>
                <p className="mt-2 text-[#c8d7f8]">Research Assistant</p>
                <ul className="mt-4 grid list-disc gap-2 pl-5 text-[#d6e3ff]">
                  {companionFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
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

        <section className="bg-[#f3f4f6] py-14 lg:py-20">
          <div className={container}>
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

        <section className="bg-gradient-to-b from-[#1f3b6d] to-[#0f2f5b] py-12 text-white lg:py-20">
          <div className={container}>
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

        <section className="bg-[#f3f4f6] py-14 lg:py-24">
          <div className={container}>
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

        <section className="mt-2 bg-[#f3f4f6]">
          <div className="mx-auto grid w-[96vw] max-w-[1240px] overflow-hidden rounded-[42px] bg-white lg:grid-cols-[1fr_1.1fr]">
            <div className="grid content-center justify-items-center bg-[#0b325d] px-8 py-10 text-center text-white lg:rounded-r-[120px] lg:px-16 lg:py-16">
              <div className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 font-extrabold text-[#1d3c6f]">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#183766] text-white">
                  GU
                </span>
                <div>
                  Gandhinagar
                  <small className="block text-[0.68rem] uppercase tracking-[0.08em] text-[#687999]">
                    University
                  </small>
                </div>
              </div>
              <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">
                A Fully AI-Enabled Smart Campus
              </h3>
              <p className="mt-2 text-[#d8e7ff]">
                Empowering the future with innovation and technology.
              </p>
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
              <h2 className="text-4xl font-semibold sm:text-5xl">
                Begin Your Journey with Us
              </h2>
              <form className="mt-5 grid gap-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="min-h-12 rounded-lg border border-[#d7dded] px-3.5 text-[#2d3d5f]"
                />
                <input
                  type="tel"
                  placeholder="Mobile no."
                  className="min-h-12 rounded-lg border border-[#d7dded] px-3.5 text-[#2d3d5f]"
                />
                <input
                  type="text"
                  placeholder="City"
                  className="min-h-12 rounded-lg border border-[#d7dded] px-3.5 text-[#2d3d5f]"
                />
                <select
                  defaultValue=""
                  className="min-h-12 rounded-lg border border-[#d7dded] px-3.5 text-[#2d3d5f]"
                >
                  <option value="" disabled>
                    Select Department
                  </option>
                  <option>Engineering</option>
                  <option>Computer Science</option>
                  <option>Management</option>
                </select>
                <input
                  type="text"
                  placeholder="Please select a department first"
                  className="min-h-12 rounded-lg border border-[#d7dded] px-3.5 text-[#2d3d5f]"
                />
                <button
                  type="submit"
                  className="min-h-12 rounded-[10px] bg-[#1e3c72] font-extrabold text-white"
                >
                  Enquire Now
                </button>
              </form>
            </div>
          </div>

          <footer className="mt-11 bg-[#052146] py-12 text-[#d4e5ff]">
            <div className={`${container} grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
              <article className="grid content-start gap-2">
                <h4 className="mb-1 text-lg font-semibold text-white">Company</h4>
                <a href="#">About Us</a>
                <a href="#">Our Motto</a>
                <a href="#">Blogs</a>
              </article>
              <article className="grid content-start gap-2">
                <h4 className="mb-1 text-lg font-semibold text-white">Support</h4>
                <a href="#">FAQ</a>
                <a href="#">Location</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms &amp; Conditions</a>
              </article>
              <article className="grid content-start gap-2">
                <h4 className="mb-1 text-lg font-semibold text-white">Contact Info</h4>
                <a href="tel:+9100401409000">+91 0040 14 0900</a>
                <a href="mailto:admissions@gandhinagaruni.ac.in">
                  admissions@gandhinagaruni.ac.in
                </a>
              </article>
              <article className="grid content-start gap-2">
                <h4 className="mb-1 text-lg font-semibold text-white">
                  Download our app
                </h4>
                <button
                  type="button"
                  className="w-fit rounded-lg border border-[#d1e6ff59] bg-[#04142d52] px-3 py-2.5 text-white"
                >
                  Get it on Google Play
                </button>
                <button
                  type="button"
                  className="w-fit rounded-lg border border-[#d1e6ff59] bg-[#04142d52] px-3 py-2.5 text-white"
                >
                  Download on the App Store
                </button>
              </article>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
