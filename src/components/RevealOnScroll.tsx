"use client";

import { useEffect } from "react";

export function RevealOnScroll() {
  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach((element, sectionIndex) => {
      (element as HTMLElement).style.setProperty(
        "--reveal-delay",
        `${Math.min(sectionIndex * 35, 140)}ms`,
      );
      element.querySelectorAll("[data-reveal-item]").forEach((item, itemIndex) => {
        item.setAttribute("style", `--item-index:${itemIndex}`);
      });
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
