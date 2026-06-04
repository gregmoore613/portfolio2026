"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { registerGsap } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const BLOCK_COUNT = 48;

export function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const isInitialMount = useRef(true);

  useEffect(() => {
    registerGsap();
    if (!overlayRef.current || reducedMotion) {
      if (overlayRef.current) overlayRef.current.style.display = "none";
      return;
    }

    const overlay = overlayRef.current;
    const blocks = overlay.querySelectorAll(".transition-block");
    const isFirstLoad = !sessionStorage.getItem("hasVisited");

    if (!isFirstLoad) {
      overlay.style.display = "none";
      return;
    }

    sessionStorage.setItem("hasVisited", "true");
    overlay.style.display = "block";

    gsap
      .timeline({
        onComplete: () => {
          overlay.style.display = "none";
        },
        defaults: { ease: "linear" },
      })
      .set(blocks, { opacity: 1, backgroundColor: "#033fed" })
      .to(blocks, {
        opacity: 0,
        duration: 0.1,
        stagger: { amount: 0.6, from: "random" },
      });
  }, [reducedMotion]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (reducedMotion || !overlayRef.current) return;

    const overlay = overlayRef.current;
    const blocks = overlay.querySelectorAll(".transition-block");

    overlay.style.display = "block";
    gsap
      .timeline({
        onComplete: () => {
          overlay.style.display = "none";
        },
      })
      .set(blocks, { opacity: 1, backgroundColor: "#033fed" })
      .to(blocks, {
        opacity: 0,
        duration: 0.08,
        stagger: { amount: 0.4, from: "random" },
      });
  }, [pathname, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div ref={overlayRef} className="transition-overlay" aria-hidden="true">
      <div className="transition-grid">
        {Array.from({ length: BLOCK_COUNT }).map((_, index) => (
          <div key={index} className="transition-block" />
        ))}
      </div>
    </div>
  );
}
