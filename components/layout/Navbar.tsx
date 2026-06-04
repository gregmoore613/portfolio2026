"use client";

type NavbarProps = {
  onMenuToggle: () => void;
  menuOpen: boolean;
};

export function Navbar({ onMenuToggle, menuOpen }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-off-white/90 backdrop-blur-sm">
      <div className="container-grid flex items-center justify-between py-4">
        <a
          href="/"
          className="inline-flex border-2 border-black bg-secondary px-3 py-1.5 font-semibold uppercase tracking-wide text-black"
          data-cursor="Home"
        >
          PORTFOLIO
        </a>

        <div className="flex items-center gap-4 md:gap-8">
          <p className="hidden text-sm uppercase tracking-wide text-primary sm:block">
            ■ Available for work
          </p>
          <button
            type="button"
            onClick={onMenuToggle}
            aria-expanded={menuOpen}
            aria-controls="fullscreen-menu"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-3.5 text-base uppercase tracking-wide text-off-white transition-colors hover:bg-black"
          >
            <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
            <span>MENU</span>
          </button>
        </div>
      </div>
    </header>
  );
}
