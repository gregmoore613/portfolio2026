import { HoverLink } from "@/components/ui/HoverLink";

export function PerimeterNav() {
  return (
    <nav
      aria-label="Site links"
      className="fixed bottom-0 left-0 right-0 z-30 hidden border-t border-border bg-off-white/90 px-[var(--page-padding)] py-4 backdrop-blur-sm md:block"
    >
      <div className="flex items-center justify-between text-sm uppercase tracking-wide">
        <div className="flex gap-1">
          <HoverLink href="https://instagram.com" external data-cursor="Instagram">
            Instagram
          </HoverLink>
          <span>,</span>
          <HoverLink href="https://linkedin.com" external data-cursor="LinkedIn">
            LinkedIn
          </HoverLink>
          <span>,</span>
        </div>

        <HoverLink href="#hero" data-cursor="Scroll">
          ↓ Scroll down
        </HoverLink>

        <HoverLink href="mailto:hello@example.com" data-cursor="Email">
          [ hello@example.com ]
        </HoverLink>
      </div>
    </nav>
  );
}
