import { containerClass } from "../../lib/styles";

export function JourneyFooterSection() {
  return (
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
          <h2 className="text-4xl font-semibold sm:text-5xl">Begin Your Journey with Us</h2>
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
        <div className={`${containerClass} grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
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
            <h4 className="mb-1 text-lg font-semibold text-white">Download our app</h4>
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
  );
}
