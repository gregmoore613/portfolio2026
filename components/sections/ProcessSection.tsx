import { LineReveal } from "@/components/ui/LineReveal";
import { SectionTag } from "@/components/ui/SectionTag";

const steps = [
  {
    number: "01",
    title: "map",
    subtitle: "Strategy // Structure",
    description:
      "We start by understanding your goals, positioning, and what makes your work valuable.",
  },
  {
    number: "02",
    title: "make",
    subtitle: "Design // Experience",
    description:
      "Your story gets translated into a visual journey where every scroll and click has purpose.",
  },
  {
    number: "03",
    title: "move",
    subtitle: "Develop // Automate",
    description:
      "We build it clean and scalable, then wire up the systems that keep it working for you.",
  },
];

export function ProcessSection() {
  return (
    <section className="section-padding container-grid border-t border-border">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionTag>Process</SectionTag>
        <h2 className="text-3xl font-semibold md:text-4xl">How it works</h2>
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.number} className="border-t border-border pt-8">
            <p className="hero-heading text-primary">{step.number}</p>
            <h3 className="hero-heading mt-2 lowercase">{step.title}</h3>
            <p className="mt-2 text-sm uppercase tracking-wide text-primary">
              {step.subtitle}
            </p>
            <LineReveal className="mt-6 text-dim-text">
              <span className="line-animate-inner block">{step.description}</span>
            </LineReveal>
          </article>
        ))}
      </div>
    </section>
  );
}
