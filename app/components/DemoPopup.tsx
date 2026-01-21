"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type DemoPopupProps = {
  open: boolean;
  onClose: () => void;
};

export default function DemoPopup({ open, onClose }: DemoPopupProps) {
  const [isVisible, setIsVisible] = useState(false); // controls mount/unmount
  const [animateIn, setAnimateIn] = useState(false); // controls classes

  useEffect(() => {
    if (open) {
      setIsVisible(true);
      const timer = setTimeout(() => setAnimateIn(true), 100);
      return () => clearTimeout(timer);
    } else {
      setAnimateIn(false);
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);
  if (!isVisible) return null;

  const demos = [
    {
      title: "stemteq website - MoveSure Transport",
      desc: "A professional transport service website designed to build trust, show services clearly, and make it easy for customers to request quotes.",
      url: "https://movesure-transport.web.app/",
      image: "/demos/movesure.png",
    },
    {
      title: "stemteq website - Yoga Studio Website",
      desc: "A calm, modern yoga website where customers can view classes and book sessions, while the admin can easily manage packages and content.",
      url: "https://yoga-class-beta.vercel.app/",
      image: "/demos/yoga.png",
    },
    {
      title: "stemteq website - WonderTots Preschool",
      desc: "A friendly, responsive preschool website designed for parents to know about the school, programs and values of it.",
      url: "https://wondertots-website.web.app/",
      image: "/demos/wondertots.png",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <button
        onClick={onClose}
        aria-label="Close demo popup"
        className={`
          absolute inset-0 bg-black/40
          transition-opacity duration-300
          ${animateIn ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* Modal */}
      <div
        className={`
          relative w-full max-w-3xl mb-4
          rounded-2xl border border-[#d0d0d0]
          bg-white shadow-xl
          max-h-[90vh] overflow-y-auto
          transition-all duration-300 ease-out
          ${animateIn ? "opacity-100 scale-100" : "opacity-0 scale-95"}
        `}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-[#e6e6e6] p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Websites
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-gray-600">
                Explore sample websites to see how your business could look
                online.
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg border border-[#d0d0d0] px-3 py-1 text-sm text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {demos.map((demo) => (
              <div
                key={demo.title}
                className="group rounded-xl border border-[#d0d0d0] bg-[#f7f7f7] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(0,0,0,0.10)]"
              >
                <div className="relative h-36 w-full overflow-hidden rounded-lg border border-[#e6e6e6] bg-white">
                  <Image
                    src={demo.image}
                    alt={`${demo.title} website preview`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <p className="mt-3 text-sm font-semibold text-gray-900">
                  {demo.title}
                </p>
                <p className="mt-1 text-xs text-gray-600">{demo.desc}</p>

                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#cfcfcf] bg-white px-3 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50"
                >
                  Visit Live Website →
                </a>
              </div>
            ))}
          </div>

          <div className="mt-6 mb-2 rounded-xl border border-[#e6e6e6] bg-[#fafafa] px-4 py-3 text-center">
            <p className="text-xs sm:text-sm text-gray-700">
              More websites are on the way as exciting new projects go live.
            </p>
          </div>

          {/* <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="text-xs text-gray-600 hover:text-gray-900"
            >
              Close preview
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}
