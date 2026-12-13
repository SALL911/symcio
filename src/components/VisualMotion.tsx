"use client";

import { useEffect } from "react";

export function VisualMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cursor = document.createElement("div");
    cursor.className = "visual-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);

    const move = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
      document.body.classList.add("has-pointer");
    };

    const tilt = (event: PointerEvent) => {
      const card = (event.currentTarget as HTMLElement);
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
    };

    const resetTilt = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.querySelectorAll<HTMLElement>("[data-tilt='true']").forEach((card) => {
      card.addEventListener("pointermove", tilt);
      card.addEventListener("pointerleave", resetTilt);
    });

    return () => {
      window.removeEventListener("pointermove", move);
      document.querySelectorAll<HTMLElement>("[data-tilt='true']").forEach((card) => {
        card.removeEventListener("pointermove", tilt);
        card.removeEventListener("pointerleave", resetTilt);
      });
      cursor.remove();
    };
  }, []);

  return null;
}
