"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { registerGsap } from "@/lib/gsap/register";
import { useIsDesktop } from "@/lib/hooks/useIsDesktop";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

type HoverLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  "data-cursor"?: string;
};

export function HoverLink({
  href,
  children,
  className = "",
  external = false,
  "data-cursor": dataCursor,
}: HoverLinkProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const splitRef = useRef<SplitType | null>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!textRef.current || !isDesktop || reducedMotion) return;

    registerGsap();
    splitRef.current = new SplitType(textRef.current, { types: "chars" });

    const chars = splitRef.current.chars;
    if (!chars) return;

    chars.forEach((char) => {
      char.classList.add("char");
      const wrapper = char.parentElement;
      if (wrapper) {
        wrapper.style.display = "inline-block";
        wrapper.style.overflow = "hidden";
        wrapper.style.verticalAlign = "top";
      }
    });

    const parent = textRef.current.closest("a");
    if (!parent) return;

    const onEnter = () => {
      gsap.to(chars, {
        yPercent: -100,
        duration: 0.4,
        ease: "power4.inOut",
        stagger: { each: 0.01, from: "start" },
        overwrite: true,
      });
    };

    const onLeave = () => {
      gsap.to(chars, {
        yPercent: 0,
        duration: 0.3,
        ease: "power4.inOut",
        stagger: { each: 0.01, from: "random" },
        overwrite: true,
      });
    };

    parent.addEventListener("mouseenter", onEnter);
    parent.addEventListener("mouseleave", onLeave);

    return () => {
      parent.removeEventListener("mouseenter", onEnter);
      parent.removeEventListener("mouseleave", onLeave);
      splitRef.current?.revert();
    };
  }, [isDesktop, reducedMotion]);

  const linkClass = `hover-link-chars inline-block uppercase tracking-wide text-primary ${className}`;

  const content = (
    <span ref={textRef} className="hover-link-chars-inner">
      {children}
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor={dataCursor}
        className={linkClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} data-cursor={dataCursor} className={linkClass}>
      {content}
    </Link>
  );
}
