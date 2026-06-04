"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import { ScrollTrigger, registerGsap } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";
import { SectionTag } from "@/components/ui/SectionTag";

const projects = [
  {
    slug: "project-one",
    title: "Project One",
    description:
      "A placeholder case study about a product redesign with measurable outcomes.",
    date: "January 2026",
  },
  {
    slug: "project-two",
    title: "Project Two",
    description:
      "An editorial brand site with scroll-driven storytelling and bold typography.",
    date: "March 2026",
  },
  {
    slug: "project-three",
    title: "Project Three",
    description:
      "A conversion-focused landing page built for creative founders and studios.",
    date: "May 2026",
  },
];

export function WorkScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    registerGsap();
    if (!sectionRef.current || reducedMotion || window.innerWidth < 992) return;

    const section = sectionRef.current;
    const visuals = section.querySelectorAll<HTMLElement>(".work-visual-item");
    const contents = section.querySelectorAll<HTMLElement>(".work-content-item");

    const activate = (index: number) => {
      visuals.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
      });
      contents.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
      });

      const lines = contents[index]?.querySelectorAll(".line-animate-inner");
      if (!lines?.length) return;

      gsap.fromTo(
        lines,
        {
          opacity: 0,
          y: "100%",
          clipPath: "inset(0% 0% 100% 0%)",
        },
        {
          opacity: 1,
          y: "0%",
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        },
      );
    };

    const triggers: ScrollTriggerInstance[] = [];

    visuals.forEach((visual, index) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: visual,
          start: "top center",
          end: "bottom center",
          onEnter: () => activate(index),
          onEnterBack: () => activate(index),
        }),
      );
    });

    activate(0);

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [reducedMotion]);

  return (
    <section id="work" ref={sectionRef} className="section-padding container-grid border-t border-border">
      <div className="mb-12">
        <SectionTag>Our work</SectionTag>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="space-y-8 lg:sticky lg:top-32 lg:self-start">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className={`work-content-item transition-opacity duration-300 ${
                index === 0 ? "is-active opacity-100" : "opacity-30"
              }`}
            >
              <h3 className="text-4xl font-semibold uppercase">{project.title}</h3>
              <div className="line-animate mt-4 max-w-md text-lg text-dim-text">
                <span className="line-animate-inner block">{project.description}</span>
              </div>
              <p className="mt-4 text-sm uppercase tracking-wide text-mid-grey">
                {project.date}
              </p>
            </article>
          ))}

          <Button href="#contact" variant="dark" dataCursor="View all">
            [ View all projects ]
          </Button>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className={`work-visual-item aspect-[4/3] bg-light-grey transition-opacity duration-300 ${
                index === 0 ? "is-active opacity-100" : "opacity-40"
              }`}
              data-cursor="View project"
            >
              <div className="flex h-full items-end p-6">
                <p className="text-sm uppercase tracking-wide text-mid-grey">
                  {project.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
