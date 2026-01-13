"use client";

import Image from "next/image";
import SideNav from "./sideNav";
import { highlightStep1 } from "./hooks/useStep1Highlight.js";
import React, { useState, useEffect } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    businessType: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [showPopup, setShowPopup] = useState(false);

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setForm({ name: "", email: "", businessType: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  useEffect(() => {
    if (status === "success") {
      setShowPopup(true);
      const timer = setTimeout(() => {
        setShowPopup(false);
        setStatus("idle"); // Reset status after popup disappears
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <main className="min-h-screen bg-[#e6e6e6] text-[#111111]">
      <SideNav />
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Header/Navbar */}
        <header className="flex items-center justify-between">
          <Image
            src="/logo.png" // <-- change this if your file has a different name
            alt="stemTEQ logo, a web design business"
            width={160} // adjust size to match your taste
            height={60}
            priority // loads logo ASAP (important for headers)
          />

          <a
            href="#contact"
            className="rounded-full border border-[#333] px-4 py-1.5 text-sm hover:bg-[#dcdcdc]"
          >
            Get in touch
          </a>
        </header>

        {/* Home section */}
        <section
          id="home"
          className="mt-20 grid gap-10 md:grid-cols-2 md:items-center "
        >
          {/* Left side: main text */}
          <div className="space-y-4 mb-28">
            <p className="text-xs uppercase tracking-[0.25em] text-gray-600">
              Web design studio
            </p>
            <h1 className="absolute left-[-9999px]">
              Web Design & Development Services, Serving Sri Lanka &
              International Clients
            </h1>

            <h2 className="text-3xl font-medium leading-snug md:text-4xl">
              Elevate your business with refined digital design.
            </h2>

            <p className="text-sm text-gray-700 md:text-base">
              <span className="text-lg">stem</span>TEQ creates clean, modern
              websites allowing you to focus on running your business, not on
              figuring out the tech. Simple process, clear communication and
              designs that feel professional.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  // Smooth scroll
                  document.getElementById("process")?.scrollIntoView({
                    behavior: "smooth",
                  });

                  // Trigger highlight after scroll finishes
                  setTimeout(() => {
                    highlightStep1();
                  }, 700); // adjust if needed
                }}
                className="rounded-full bg-black px-5 py-2 text-sm font-medium text-[#e6e6e6] hover:bg-gray-900"
              >
                Start a project
              </button>
              <a
                href="#services"
                className="rounded-full border border-[#555] px-5 py-2 text-sm text-black hover:border-black hover:bg-gray-200"
              >
                View services
              </a>
            </div>
          </div>

          {/* Right side: small highlight box */}
          <div className="rounded-xl border border-[#c5c5c5] bg-[#f3f3f3] p-6 text-sm text-gray-800">
            <p className="font-medium mb-2 ">What we focus on</p>
            <ul className="space-y-1 text-xs md:text-sm">
              <li>
                • Mobile-friendly layouts where site looks great on every
                device.
              </li>
              <li>
                • A Clear layout, helping visitors reach what they need fast.{" "}
              </li>
              <li>
                • Easy updates and long-term support, without the complexity.
              </li>
              <li>• Custom design made for your business alone.</li>
            </ul>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mt-24 space-y-6">
          {/* Section label */}
          <p className="text-xs uppercase tracking-[0.25em] text-gray-600">
            Services
          </p>

          {/* Section heading */}
          <h2 className="text-2xl font-medium md:text-3xl">
            Websites that feel simple for your customers, and for you.
          </h2>

          {/* Short intro text */}
          <p className="max-w-2xl text-sm text-gray-700">
            <span className="text-lg">stem</span>TEQ focuses on clear, minimal
            websites for real businesses. No clutter, no overcomplication — just
            the pages your customers actually need.
          </p>

          {/* Services grid */}
          <div className="grid gap-6 md:grid-cols-3 text-sm">
            {/* Card 1 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d0d0d0] bg-[#f7f7f7] p-4">
              <div>
                <h3 className="mb-2 text-base font-semibold">
                  Shops & services
                </h3>
                <p className="text-xs text-gray-700">
                  Clean sites for salons, clinics, studios, and local businesses
                  with essential info, pricing, and contact.
                </p>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-gray-500">
                Home · About · Services · Contact
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d0d0d0] bg-[#f7f7f7] p-4">
              <div>
                <h3 className="mb-2 text-base font-semibold">
                  Schools & institutes
                </h3>
                <p className="text-xs text-gray-700">
                  Pages for programs, admissions, events, and updates — easy for
                  parents and students to navigate.
                </p>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-gray-500">
                Programs · News · Gallery · Contact
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d0d0d0] bg-[#f7f7f7] p-4">
              <div>
                <h3 className="mb-2 text-base font-semibold">Ongoing care</h3>
                <p className="text-xs text-gray-700">
                  Small content updates, image changes, and adjustments as your
                  business grows — without tech stress.
                </p>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-gray-500">
                Text edits · New sections · Image refresh
              </p>
            </div>
          </div>
          <p className="text-s text-gray-700 text-center">
            Serving clients in Sri Lanka and internationally through remote
            delivery.
          </p>
        </section>

        {/* Process */}
        <section id="process" className="mt-24 space-y-6">
          {/* Section label */}
          <p className="text-xs uppercase tracking-[0.25em] text-gray-600">
            Process
          </p>

          {/* Section heading */}
          <h2 className="text-2xl font-medium md:text-3xl">
            A simple, guided process from idea to live website.
          </h2>

          {/* Short intro text */}
          <p className="max-w-2xl text-sm text-gray-700">
            <span className="text-lg">stem</span>TEQ keeps things structured but
            lightweight — you always know what’s happening next, without long
            technical meetings or confusing tools.
          </p>

          {/* Steps */}
          <div className="space-y-9 border-l border-[#cfcfcf] pl-9 max-w-xl">
            {/* Step 1 */}
            <div id="step1" className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 01
              </p>
              <h3 className="text-sm font-semibold">Send a message</h3>
              <p className="text-sm text-gray-700">
                Share a brief message through the contact form below with your
                business details and requirements.
                <span className="text-lg"> stem</span>TEQ will respond promptly
                with the next steps and a simple outline for your project.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 02
              </p>
              <h3 className="text-sm font-semibold">Structure & content</h3>
              <p className="text-sm text-gray-700">
                Together, we confirm the key pages, sections, and messages for
                your website, ensuring everything is clear, organized, and
                aligned with your goals.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 03
              </p>
              <h3 className="text-sm font-semibold">Design & build</h3>
              <p className="text-sm text-gray-700">
                <span className="text-lg">stem</span>TEQ designs and develops
                your site, then shares a live preview link so you can review and
                request changes.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 04
              </p>
              <h3 className="text-sm font-semibold">Launch & support</h3>
              <p className="text-sm text-gray-700">
                The site goes live on your domain, and{" "}
                <span className="text-lg">stem</span>TEQ helps with content
                updates as your business grows.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-24 mb-18 sm:mb-24">
          <div className="grid gap-12 md:grid-cols-2">
            {/* LEFT SIDE — TEXT + FORM */}
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.25em] text-gray-600">
                Contact
              </p>

              <h2 className="text-2xl md:text-3xl font-medium">
                Ready to talk about your website?{" "}
                <span className="text-3xl md:text-4xl">stem</span>TEQ is ready
                to respond.
              </h2>

              <p className="max-w-xl text-sm text-gray-700">
                Share a few details about your business.{" "}
                <span className="text-lg">stem</span>TEQ will reply with ideas,
                timelines, and a simple plan — no pressure, no complicated
                forms.
              </p>

              <form
                onSubmit={handleContactSubmit}
                className="mt-8 space-y-5 max-w-md text-sm"
              >
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-600">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-md border border-[#cfcfcf] bg-white px-3 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-600">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-md border border-[#cfcfcf] bg-white px-3 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-600">
                    Business type
                  </label>
                  <input
                    type="text"
                    required
                    value={form.businessType}
                    onChange={(e) =>
                      setForm({ ...form, businessType: e.target.value })
                    }
                    placeholder="Shop, school, clinic, café…"
                    className="w-full rounded-md border border-[#cfcfcf] bg-white px-3 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-600">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    required
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    rows={4}
                    className="w-full rounded-md border border-[#cfcfcf] bg-white px-3 py-2 text-sm outline-none focus:border-black"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-black px-6 py-2 text-sm font-medium text-[#e6e6e6] hover:bg-gray-900"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "error" && (
                  <p className="text-xs text-red-700 pt-2">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </div>

            {/* RIGHT SIDE — IMAGE */}
            <div className="flex justify-center items-end">
              <img
                src="/contact.png"
                alt="Contact illustration"
                className="w-full max-w-sm md:max-w-md"
              />
            </div>
          </div>

          {showPopup && (
            <div className="fixed top-6 right-6 bg-white border border-green-300 text-black px-5 py-3 rounded-xl shadow-md flex items-center gap-3 animate-fadeIn">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-sm font-medium">
                Your message has been sent!
              </span>
            </div>
          )}
        </section>

        <footer className="border-t border-[#d0d0d0] py-10 mt-18 sm:mt-24">
          <div className="mx-auto max-w-5xl px-6 flex flex-col items-center gap-6 text-center">
            {/* Logo */}
            <img
              src="/logo.png"
              alt="stemTEQ logo"
              className="h-10 opacity-90"
            />

            {/* Contact icons */}
            <div className=" sm:flex items-center gap-8 text-sm text-gray-800">
              {/* Email */}
              <a
                href="mailto:stemteq@gmail.com"
                className="pb-4 sm:pb-0 flex items-center gap-2 hover:text-black transition"
              >
                <i className="bi bi-envelope-fill text-lg"></i>
                stemteq@gmail.com
              </a>

              {/* Phone */}
              <a
                href="tel:+94742220078"
                className="flex items-center gap-2 hover:text-black transition"
              >
                <i className="bi bi-telephone-fill text-lg"></i>
                +94 74 222 0078
              </a>
            </div>

            {/* Copyright */}
            <p className="text-xs text-gray-500 pt-2">
              © {new Date().getFullYear()} <span className="text-sm">stem</span>
              TEQ • Sri Lanka • Empowering your digital presence.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
