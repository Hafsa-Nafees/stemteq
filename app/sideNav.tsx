"use client";

import { useEffect, useState } from "react";

type Section = {
  id: string;
  label: string;
};

const SECTIONS: Section[] = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function SideNav() {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        {
          threshold: 0.8, // 50% of section visible
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-10 hidden sm:block">
      <div className="dot-nav flex flex-col items-center gap-20">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group relative"
          >
            {/* Dot */}
            <span
              className={`
                block h-5 w-5 rounded-full border border-gray-600 transition-colors
                ${activeId === section.id ? "bg-gray-800" : "bg-[#e6e6e6]"}
              `}
            />

            {/* Label bubble on hover */}
            <span
              className="
                pointer-events-none absolute left-5 top-1/2 -translate-y-1/2
                whitespace-nowrap rounded-full bg-black px-2 py-1
                text-xs text-[#e6e6e6]
                opacity-0 group-hover:opacity-100 group-hover:translate-x-1
                transition-all
              "
            >
              {section.label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
