"use client";

import { useState } from "react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { registerGsap } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { SectionTag } from "@/components/ui/SectionTag";

const testimonials = [
  {
    project: "Project One",
    quote:
      "Since the relaunch, we've received so many compliments on how clean, professional, and engaging the site looks.",
    name: "Alex Rivera",
    role: "Founder, Project One",
  },
  {
    project: "Project Two",
    quote:
      "I loved the whole process from start to finish. The creativity in keeping the brand intact throughout was perfect.",
    name: "Jordan Lee",
    role: "Creative Director, Project Two",
  },
  {
    project: "Project Three",
    quote:
      "They translated my ideas into real tangible website things that work. It was the perfect site I was dreaming of.",
    name: "Sam Chen",
    role: "Founder, Project Three",
  },
];

export function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!quoteRef.current || reducedMotion) return;
    registerGsap();
    gsap.fromTo(
      quoteRef.current,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
    );
  }, [index, reducedMotion]);

  const current = testimonials[index];

  return (
    <section className="section-padding container-grid border-t border-border">
      <div className="mb-12 flex items-center justify-between">
        <SectionTag>Feedback</SectionTag>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              setIndex((value) => (value - 1 + testimonials.length) % testimonials.length)
            }
            className="border border-border px-3 py-2 uppercase tracking-wide hover:bg-black hover:text-off-white"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => setIndex((value) => (value + 1) % testimonials.length)}
            className="border border-border px-3 py-2 uppercase tracking-wide hover:bg-black hover:text-off-white"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="aspect-[4/3] bg-light-grey p-6">
          <p className="text-sm uppercase tracking-wide text-mid-grey">Case Study</p>
          <p className="mt-2 text-2xl font-semibold">{current.project}</p>
        </div>

        <figure>
          <blockquote ref={quoteRef} className="text-2xl leading-relaxed md:text-3xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <p className="font-semibold">{current.name}</p>
            <p className="text-dim-text">{current.role}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
