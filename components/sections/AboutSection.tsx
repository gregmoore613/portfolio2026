import { Button } from "@/components/ui/Button";
import { LineReveal } from "@/components/ui/LineReveal";
import { SectionTag } from "@/components/ui/SectionTag";

export function AboutSection() {
  return (
    <section id="about" className="section-padding container-grid border-t border-border">
      <div className="mb-12">
        <SectionTag>About</SectionTag>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
        <LineReveal as="h2" className="text-3xl font-semibold leading-tight md:text-5xl lg:col-span-3 lg:col-start-2 lg:text-right">
          <span className="line-animate-inner block">
            Most portfolios just sit there, but yours is about to tell a story
            people remember.
          </span>
          <span className="line-animate-inner block">
            Right now? Your work might be stronger than how it&apos;s presented.
          </span>
        </LineReveal>

        <LineReveal className="max-w-xl text-lg leading-relaxed text-dim-text lg:col-span-2">
          <span className="line-animate-inner block">
            At <span className="text-primary">Portfolio</span>, we build experiences
            that capture the full weight of what you&apos;ve made and tell your full
            story.
          </span>
          <span className="line-animate-inner block mt-4 italic font-semibold text-black">
            Then we make it look fire!!
          </span>
        </LineReveal>
      </div>

      <div className="mt-12">
        <Button href="#work" dataCursor="View work">
          More about us
        </Button>
      </div>
    </section>
  );
}
