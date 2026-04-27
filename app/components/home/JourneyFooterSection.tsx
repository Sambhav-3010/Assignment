"use client";

import Image from "next/image";
import { FaApple, FaGooglePlay, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";

import { asset } from "../../lib/assets";
import { containerClass } from "../../lib/styles";

export function JourneyFooterSection() {
  return (
    <section className="mt-2 bg-gradient-to-b from-[#e8ecf4] to-[#f3f4f6]">
      <div className="mx-auto grid w-[96vw] max-w-[1280px] overflow-hidden rounded-[42px] neumorph lg:grid-cols-[1fr_1.1fr]">
        <div className="grid content-center justify-items-center bg-gradient-to-br from-[#0d2240] to-[#1a3566] px-8 py-12 text-center text-white lg:rounded-r-[120px] lg:px-16 lg:py-18">
          {/* GU Logo */}
          <div className="inline-flex items-center gap-3 rounded-full bg-white/90 px-5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.1)] backdrop-blur-sm">
            <Image
              src={asset("/assets/images/brand/gu/logo-dark.png")}
              alt="Gandhinagar University"
              width={200}
              height={44}
              className="h-9 w-auto"
            />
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
            <a href="#" className="flex items-center gap-2 transition-colors duration-200 hover:text-white">
              About Us
            </a>
            <a href="#" className="flex items-center gap-2 transition-colors duration-200 hover:text-white">
              Our Motto
            </a>
            <a href="#" className="flex items-center gap-2 transition-colors duration-200 hover:text-white">
              Blogs
            </a>
          </article>

          <article className="grid content-start gap-3">
            <h4 className="mb-1 text-lg font-bold text-white">Support</h4>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              FAQ
            </a>
            <a href="#" className="flex items-center gap-2 transition-colors duration-200 hover:text-white">
              <HiOutlineMapPin className="h-4 w-4 shrink-0" />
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
              className="flex items-center gap-2 transition-colors duration-200 hover:text-white"
            >
              <HiOutlinePhone className="h-4 w-4 shrink-0" />
              +91 0040 14 0900
            </a>
            <a
              href="mailto:admissions@gandhinagaruni.ac.in"
              className="flex items-center gap-2 transition-colors duration-200 hover:text-white"
            >
              <HiOutlineEnvelope className="h-4 w-4 shrink-0" />
              admissions@gandhinagaruni.ac.in
            </a>

            {/* Social icons */}
            <div className="mt-2 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#94b0df] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#94b0df] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#94b0df] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
              >
                <FaXTwitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#94b0df] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#94b0df] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>
          </article>

          <article className="grid content-start gap-3">
            <h4 className="mb-1 text-lg font-bold text-white">Download our app</h4>
            {/* Google Play Badge */}
            <button
              type="button"
              className="flex w-[180px] items-center gap-2.5 rounded-lg border border-white/20 bg-black px-4 py-2.5 text-white transition-all duration-300 hover:border-white/40 hover:bg-[#111]"
            >
              <FaGooglePlay className="h-7 w-7 shrink-0" />
              <div className="text-left">
                <p className="text-[9px] font-medium uppercase leading-none tracking-wider opacity-80">
                  GET IT ON
                </p>
                <p className="text-sm font-semibold leading-tight">
                  Google Play
                </p>
              </div>
            </button>
            {/* App Store Badge */}
            <button
              type="button"
              className="flex w-[180px] items-center gap-2.5 rounded-lg border border-white/20 bg-black px-4 py-2.5 text-white transition-all duration-300 hover:border-white/40 hover:bg-[#111]"
            >
              <FaApple className="h-7 w-7 shrink-0" />
              <div className="text-left">
                <p className="text-[9px] font-medium uppercase leading-none tracking-wider opacity-80">
                  Download on the
                </p>
                <p className="text-sm font-semibold leading-tight">
                  App Store
                </p>
              </div>
            </button>
          </article>
        </div>

        <div className={`${containerClass} mt-10 border-t border-white/10 pt-6`}>
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Footer logo */}
            <Image
              src={asset("/assets/images/brand/gu/logo-dark.png")}
              alt="Gandhinagar University"
              width={180}
              height={40}
              className="h-8 w-auto brightness-0 invert opacity-70"
            />
            <p className="text-sm text-[#5a7aa8]">
              © 2025 Gandhinagar University. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
