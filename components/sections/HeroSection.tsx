import { Button } from "@/components/ui/Button";
import { SelectionBox } from "@/components/ui/SelectionBox";

export function HeroSection() {
  return (
    <section id="hero" className="section-padding container-grid min-h-screen pb-32 pt-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <h1 className="hero-heading">Turn your</h1>
          <h1 className="hero-heading">traffic into</h1>
          <h1 className="hero-heading">
            <SelectionBox>booked</SelectionBox>
          </h1>
          <h1 className="hero-subheading">dream clients.</h1>
        </div>

        <p className="max-w-sm self-start text-lg leading-relaxed lg:col-start-2 lg:row-start-1 lg:col-span-2 lg:row-span-2 lg:mt-8">
          Placeholder hero copy for your portfolio. This layout mirrors the
          NVRMND split headline with a supporting paragraph aligned to the grid.
        </p>
      </div>

      <div className="mt-16 flex flex-wrap items-center gap-4">
        <Button href="#contact" dataCursor="Get in touch">
          Let&apos;s build yours
        </Button>
        <Button href="#about" variant="primary" dataCursor="Learn more">
          More about me
        </Button>
      </div>
    </section>
  );
}
