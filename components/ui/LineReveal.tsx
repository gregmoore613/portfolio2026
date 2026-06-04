"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "@/lib/gsap/register";
import { registerGsap } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

type LineRevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2" | "h3" | "div";
};

export function LineReveal({
  children,
  className = "",
  as: Tag = "p",
}: LineRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    registerGsap();
    if (!ref.current || reducedMotion) return;

    const lines = ref.current.querySelectorAll(".line-animate-inner");

    gsap.set(lines, {
      opacity: 0,
      y: "100%",
      clipPath: "inset(0% 0% 100% 0%)",
    });

    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(lines, {
          opacity: 1,
          y: "0%",
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        });
      },
    });
  }, [reducedMotion]);

  return (
    <Tag ref={ref as never} className={`line-animate ${className}`}>
      {children}
    </Tag>
  );
}
