"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap } from "@/lib/gsap/register";
import { useIsDesktop } from "@/lib/hooks/useIsDesktop";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isDesktop || reducedMotion) {
      document.body.classList.remove("is--cursor");
      return;
    }

    registerGsap();
    document.body.classList.add("is--cursor");

    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return;

    const xOffset = 6;
    const yOffset = 140;
    let currentTarget: HTMLElement | null = null;
    let lastText = "";

    gsap.set(cursor, { xPercent: xOffset, yPercent: yOffset });

    const xTo = gsap.quickTo(cursor, "x", { ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { ease: "power3" });

    const onMouseMove = (event: MouseEvent) => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const cursorX = event.clientX;
      const cursorY = event.clientY + scrollY;

      let xPercent = xOffset;
      let yPercent = yOffset;

      if (cursorX > windowWidth * 0.81) xPercent = -100;
      if (cursorY > scrollY + windowHeight * 0.9) yPercent = -120;

      gsap.set(cursor, { xPercent, yPercent });
      xTo(cursorX);
      yTo(cursorY);

      if (currentTarget) {
        const newText = currentTarget.getAttribute("data-cursor") || "";
        if (newText !== lastText) {
          label.textContent = newText;
          lastText = newText;
        }
      }
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]",
      );
      if (target) {
        currentTarget = target;
        const text = target.getAttribute("data-cursor") || "";
        label.textContent = text;
        lastText = text;
        cursor.classList.add("is-visible");
      }
    };

    const onMouseOut = (event: MouseEvent) => {
      const related = event.relatedTarget as HTMLElement | null;
      if (!related?.closest("[data-cursor]")) {
        currentTarget = null;
        lastText = "";
        cursor.classList.remove("is-visible");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      document.body.classList.remove("is--cursor");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [isDesktop, reducedMotion]);

  if (!isDesktop || reducedMotion) return null;

  return (
    <div ref={cursorRef} className="cursor-label" aria-hidden="true">
      <p ref={labelRef} />
    </div>
  );
}
