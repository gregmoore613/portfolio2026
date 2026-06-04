"use client";

import { SectionTag } from "@/components/ui/SectionTag";

export function FooterSection() {
  return (
    <footer id="contact" className="section-padding container-grid border-t border-border pb-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <SectionTag>Newsletter</SectionTag>
          <h2 className="mt-6 text-3xl font-semibold md:text-4xl">The archive</h2>
          <p className="mt-6 max-w-xl text-dim-text">
            Placeholder newsletter section. Building in real time and writing everything
            down along the way — strategy, projects, systems, and the messy middle.
          </p>
        </div>

        <div>
          <h3 className="bg-secondary px-2 py-1 text-base uppercase tracking-wide text-black">
            Join the archive
          </h3>
          <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-border bg-transparent px-3 py-3"
            />
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full border border-border bg-transparent px-3 py-3"
            />
            <button
              type="submit"
              className="w-full bg-secondary px-4 py-3 uppercase tracking-wide text-black"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-sm uppercase tracking-wide text-mid-grey md:flex-row md:justify-between">
        <p>© 2026 All Rights Reserved.</p>
        <div className="flex gap-4">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
