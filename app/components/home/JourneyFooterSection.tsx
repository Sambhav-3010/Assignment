import { containerClass } from "../../lib/styles";

export function JourneyFooterSection() {
  return (
    <section className="mt-2 bg-gradient-to-b from-[#e8ecf4] to-[#f3f4f6]">
      <div className="mx-auto grid w-[96vw] max-w-[1280px] overflow-hidden rounded-[42px] neumorph lg:grid-cols-[1fr_1.1fr]">
        <div className="grid content-center justify-items-center bg-gradient-to-br from-[#0d2240] to-[#1a3566] px-8 py-12 text-center text-white lg:rounded-r-[120px] lg:px-16 lg:py-18">
          <div className="inline-flex items-center gap-3 rounded-full bg-white/90 px-5 py-2.5 font-extrabold text-[#1d3c6f] shadow-[0_4px_14px_rgba(0,0,0,0.1)] backdrop-blur-sm">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#1a3566] to-[#274c95] text-sm font-bold text-white">
              GU
            </span>
            <div className="text-left">
              Gandhinagar
              <small className="block text-[0.68rem] uppercase tracking-[0.08em] text-[#687999]">
                University
              </small>
            </div>
          </div>
          <h3 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
            A Fully AI-Enabled Smart Campus
          </h3>
          <p className="mt-3 text-lg text-[#94b0df]">
            Empowering the future with innovation and technology.
          </p>
        </div>

        <div className="px-8 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Begin Your{" "}
            <span className="bg-gradient-to-r from-[#274c95] to-[#4a7dd4] bg-clip-text text-transparent">
              Journey
            </span>{" "}
            with Us
          </h2>
          <form className="mt-6 grid gap-3.5">
            <input
              type="text"
              placeholder="Full Name"
              className="min-h-13 rounded-xl border border-[#d7dded] bg-white/70 px-4 text-[#2d3d5f] backdrop-blur-sm transition-all duration-200 focus:border-[#274c95]/50 focus:shadow-[0_0_0_3px_rgba(39,76,149,0.1)] focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Mobile no."
              className="min-h-13 rounded-xl border border-[#d7dded] bg-white/70 px-4 text-[#2d3d5f] backdrop-blur-sm transition-all duration-200 focus:border-[#274c95]/50 focus:shadow-[0_0_0_3px_rgba(39,76,149,0.1)] focus:outline-none"
            />
            <input
              type="text"
              placeholder="City"
              className="min-h-13 rounded-xl border border-[#d7dded] bg-white/70 px-4 text-[#2d3d5f] backdrop-blur-sm transition-all duration-200 focus:border-[#274c95]/50 focus:shadow-[0_0_0_3px_rgba(39,76,149,0.1)] focus:outline-none"
            />
            <select
              defaultValue=""
              className="min-h-13 rounded-xl border border-[#d7dded] bg-white/70 px-4 text-[#2d3d5f] backdrop-blur-sm transition-all duration-200 focus:border-[#274c95]/50 focus:shadow-[0_0_0_3px_rgba(39,76,149,0.1)] focus:outline-none"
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
              className="min-h-13 rounded-xl border border-[#d7dded] bg-white/70 px-4 text-[#2d3d5f] backdrop-blur-sm transition-all duration-200 focus:border-[#274c95]/50 focus:shadow-[0_0_0_3px_rgba(39,76,149,0.1)] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-13 rounded-xl bg-gradient-to-r from-[#1f3d73] to-[#274c95] font-extrabold text-white shadow-[0_8px_24px_rgba(31,61,115,0.3)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(31,61,115,0.45)] hover:-translate-y-0.5"
            >
              Enquire Now
            </button>
          </form>
        </div>
      </div>

      <footer className="mt-14 bg-gradient-to-b from-[#052146] to-[#031830] py-14 text-[#94b0df]">
        <div className={`${containerClass} grid gap-8 sm:grid-cols-2 lg:grid-cols-4`}>
          <article className="grid content-start gap-3">
            <h4 className="mb-1 text-lg font-bold text-white">Company</h4>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              About Us
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Our Motto
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Blogs
            </a>
          </article>
          <article className="grid content-start gap-3">
            <h4 className="mb-1 text-lg font-bold text-white">Support</h4>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              FAQ
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Location
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Terms &amp; Conditions
            </a>
          </article>
          <article className="grid content-start gap-3">
            <h4 className="mb-1 text-lg font-bold text-white">Contact Info</h4>
            <a
              href="tel:+9100401409000"
              className="transition-colors duration-200 hover:text-white"
            >
              +91 0040 14 0900
            </a>
            <a
              href="mailto:admissions@gandhinagaruni.ac.in"
              className="transition-colors duration-200 hover:text-white"
            >
              admissions@gandhinagaruni.ac.in
            </a>
          </article>
          <article className="grid content-start gap-3">
            <h4 className="mb-1 text-lg font-bold text-white">Download our app</h4>
            <button
              type="button"
              className="w-fit rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.12]"
            >
              Get it on Google Play
            </button>
            <button
              type="button"
              className="w-fit rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.12]"
            >
              Download on the App Store
            </button>
          </article>
        </div>

        <div className={`${containerClass} mt-10 border-t border-white/10 pt-6 text-center text-sm text-[#5a7aa8]`}>
          © 2025 Gandhinagar University. All rights reserved.
        </div>
      </footer>
    </section>
  );
}
