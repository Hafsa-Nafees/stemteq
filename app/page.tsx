"use client";

import Image from "next/image";
import SideNav from "./sideNav";
import { highlightStep1 } from "./hooks/useStep1Highlight.js";
import React, { useState, useEffect } from "react";
import DemoPopup from "./components/DemoPopup";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    businessType: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [showPopup, setShowPopup] = useState(false);

  const [demoOpen, setDemoOpen] = useState(false);

  const whatsappNumber = "94742220078"; // no +, no spaces
  const whatsappText = encodeURIComponent(
    "Hi stemTEQ, I’m looking to grow my business with a well-designed website and would appreciate more information about your services",
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  {
    /* message sending and receiving success message */
  }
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
  function closePopup() {
    setShowPopup(false);
    setStatus("idle");
  }
  useEffect(() => {
    if (status === "success") {
      setShowPopup(true);
    }
  }, [status]);

  return (
    <main className="min-h-screen bg-[#e6e6e6] text-[#111111]">
      <SideNav />
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Image
            src="/logo.png"
            alt="stemTEQ logo,Professional web design and development"
            width={160}
            height={60}
            priority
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
          <div className="space-y-4 mb-16 md:mb-20">
            <p className="text-xs uppercase tracking-[0.25em] text-gray-600">
              Web design studio
            </p>

            <h1 className="text-3xl font-medium leading-snug md:text-4xl">
              Web Design & Development Services{" "}
              <span className="text-xl block">
                {" "}
                Serving Sri Lanka & International Businesses
              </span>
            </h1>

            <p className="text-sm text-gray-700 md:text-base">
              <span className="text-lg">stem</span>TEQ builds professional
              websites that help businesses grow and look reliable online. We
              take care of the website process in a simple, stress-free way, so
              you can focus on running your business, with clear communication
              and an easy approach. We deliver professional results you can feel
              confident about.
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
                  }, 700);
                }}
                className="rounded-full bg-black px-5 py-2 text-sm font-medium text-[#e6e6e6] hover:bg-gray-900"
              >
                Get My Website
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
                • A Clear layout, helping visitors reach what they need
                fast.{" "}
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
            <span className="text-lg">stem</span>TEQ focuses on creating clear,
            minimal websites for real businesses. No clutter, no
            overcomplication, just the pages your customers actually need.
          </p>

          {/* Services grid */}
          <div className="grid gap-6 md:grid-cols-3 text-sm">
            {/* Card 1 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d0d0d0] bg-[#f7f7f7] p-4">
              <div>
                <h3 className="mb-2 text-base font-semibold">
                  Shops & Services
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
                  Schools & Institutes
                </h3>
                <p className="text-xs text-gray-700">
                  Pages for programs, admissions, events, and updates. Easy for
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
                  business grows without tech stress.
                </p>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-gray-500">
                Text edits · New sections · Image refresh
              </p>
            </div>
          </div>

          {/* Location line */}
          <p className="text-s text-center text-gray-700">
            Serving clients in Sri Lanka and internationally through remote
            delivery.
          </p>

          {/* Demo websites CTA */}
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setDemoOpen(true)}
              className=" group relative w-full max-w-xl rounded-xl border-8 border-[#cfcfcf]
               bg-[repeating-linear-gradient(110deg,#d0cfcf_0%,#c5c4c4_5%,#ffffff_10%,#d0cfcf_20%)]
                px-6 py-5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.12)] focus:outline-none"
            >
              <span
                className=" pointer-events-none absolute -inset-1 rounded-xl opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100"
                style={{ boxShadow: "0 0 0 2px rgba(0,0,0,0.18)" }}
              />
              <div className="relative flex items-center justify-between gap-4">
                <div className="text-left">
                  <p className="text-base font-semibold text-gray-900">
                    See How Your Website Could Look
                  </p>
                  <p className="mt-1 text-xs text-gray-600">
                    Each website is customised to the business — no templates
                  </p>
                </div>

                {/* Direction arrow (improved) */}
                <span
                  className=" text-2xl font-medium text-gray-800 transition-transform duration-300 group-hover:translate-x-2"
                  aria-hidden
                >
                  →
                </span>
              </div>
            </button>
          </div>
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
            lightweight. You always know what’s happening next, without long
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
                Send us a short message using the contact form or the quick
                WhatsApp chat on the right. Once we hear from you,{" "}
                <span className="text-lg"> stem</span>TEQ will respond with
                suitable plans and packages for your business.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 02
              </p>
              <h3 className="text-sm font-semibold">Structure & content</h3>
              <p className="text-sm text-gray-700">
                Once you select the right package, we’ll arrange a short and
                easy discussion to understand your business goals and plan a
                website designed to support your growth and reach more
                customers.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 03
              </p>
              <h3 className="text-sm font-semibold">Design & build</h3>
              <p className="text-sm text-gray-700">
                <span className="text-lg"> stem</span>TEQ designs and develops
                your website within the agreed timeline. You’ll receive regular
                updates during the process and can share feedback, ensuring the
                final result aligns with your business goals.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-gray-600">
                Step 04
              </p>
              <h3 className="text-sm font-semibold">Launch & support</h3>
              <p className="text-sm text-gray-700">
                Once you approve the final version, your website is launched and
                becomes accessible to customers. This strengthens your online
                presence and supports steady business growth.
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
                timelines, and a simple plan. No pressure, no complicated forms.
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
                Your message has been sent!{" "}
                <div> We’ll get back to you via email soon.</div>
              </span>
              <button
                onClick={closePopup}
                className="ml-3 rounded-full border border-[#cfcfcf] bg-black px-4 py-1 text-xs font-medium text-white hover:bg-gray-900"
              >
                OK
              </button>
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
                className="pb-4 sm:pb-0 flex items-center gap-2 hover:text-black transition"
              >
                <i className="bi bi-telephone-fill text-lg"></i>
                +94 74 222 0078
              </a>

              {/* Whatsapp */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-black transition"
              >
                <i className="bi bi-whatsapp text-lg"></i>
                WhatsApp · Quick chat
              </a>
            </div>

            {/* Copyright */}
            <p className="text-xs text-gray-500 pt-2">
              © 2026 <span className="text-sm">stem</span>
              TEQ • Sri Lanka • Empowering your digital presence.
            </p>
          </div>
        </footer>
      </div>
      <DemoPopup open={demoOpen} onClose={() => setDemoOpen(false)} />
    </main>
  );
}
