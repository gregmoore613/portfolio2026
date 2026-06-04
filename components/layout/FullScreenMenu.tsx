"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HoverLink } from "@/components/ui/HoverLink";
import { registerGsap } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

type FullScreenMenuProps = {
  open: boolean;
  onClose: () => void;
};

const navItems = [
  { number: "01", label: "Home", href: "#hero" },
  { number: "02", label: "About", href: "#about" },
  { number: "03", label: "Work", href: "#work" },
  { number: "04", label: "Contact", href: "#contact" },
];

export function FullScreenMenu({ open, onClose }: FullScreenMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    registerGsap();
    if (!menuRef.current || reducedMotion) return;

    if (open) {
      gsap.fromTo(
        menuRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.35, ease: "power2.out" },
      );
      gsap.fromTo(
        ".menu-nav-item",
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.1,
        },
      );
    }
  }, [open, reducedMotion]);

  const moveCornersTo = (target: HTMLElement | null) => {
    if (!cornersRef.current || !target || reducedMotion) return;
    const linkRect = target.getBoundingClientRect();
    const menuRect = menuRef.current?.getBoundingClientRect();
    if (!menuRect) return;

    gsap.to(cornersRef.current, {
      x: linkRect.left - menuRect.left - 8,
      y: linkRect.top - menuRect.top - 8,
      width: linkRect.width + 16,
      height: linkRect.height + 16,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  return (
    <div
      id="fullscreen-menu"
      ref={menuRef}
      aria-hidden={!open}
      className={`fixed inset-0 z-50 bg-primary text-off-white transition-opacity duration-300 ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="container-grid grid h-full grid-cols-1 gap-8 py-8 lg:grid-cols-2 lg:py-12">
        <div className="relative flex flex-col justify-center">
          <nav aria-label="Main navigation" className="relative space-y-2">
            <div
              ref={cornersRef}
              className="nav-corners pointer-events-none absolute left-0 top-0 h-16 w-40"
            >
              <span className="nav-corner is--tl" />
              <span className="nav-corner is--tr" />
              <span className="nav-corner is--bl" />
              <span className="nav-corner is--br" />
            </div>

            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                onMouseEnter={(event) => moveCornersTo(event.currentTarget)}
                className={`menu-nav-item menu-heading relative inline-block text-off-white/50 transition-colors hover:text-off-white ${
                  index === 0 ? "text-off-white" : ""
                }`}
              >
                <span className="absolute -right-8 top-0 text-sm font-sans">
                  {item.number}
                </span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-center gap-8 text-sm uppercase tracking-wide">
          <div>
            <h3 className="mb-3 text-secondary">Socials</h3>
            <div className="space-y-2">
              <HoverLink href="https://instagram.com" external className="text-off-white">
                Instagram
              </HoverLink>
              <HoverLink href="https://linkedin.com" external className="text-off-white">
                LinkedIn
              </HoverLink>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-secondary">E-mail</h3>
            <HoverLink href="mailto:hello@example.com" className="text-off-white">
              [ hello@example.com ]
            </HoverLink>
          </div>

          <div>
            <h3 className="mb-3 bg-secondary px-2 py-1 text-black">Join the archive</h3>
            <form className="space-y-3" onSubmit={(event) => event.preventDefault()}>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-off-white/40 bg-transparent px-3 py-2 text-off-white placeholder:text-off-white/50"
              />
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full border border-off-white/40 bg-transparent px-3 py-2 text-off-white placeholder:text-off-white/50"
              />
              <button
                type="submit"
                className="w-full bg-secondary px-4 py-3 text-black uppercase tracking-wide"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
