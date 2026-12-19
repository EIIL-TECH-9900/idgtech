"use client";
import { useEffect } from "react";
export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target: element, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(element);
        import("motion/mini").then(({ animate }) => {
          if (element.isConnected)
            animate(
              element,
              {
                opacity: [0.6, 1],
                transform: ["translateY(16px)", "translateY(0px)"],
              },
              { duration: 0.55 },
            );
        });
      }
    });
    document
      .querySelectorAll(".sectionTitle, .scene, .architecture")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
