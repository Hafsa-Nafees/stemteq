"use client";

export function highlightStep1() {
  const el = document.getElementById("step1");
  if (!el) return;

  el.classList.add("highlight-step");

  setTimeout(() => {
    el.classList.remove("highlight-step");
  }, 1500);
}
