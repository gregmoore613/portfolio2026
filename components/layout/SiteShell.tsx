"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { FullScreenMenu } from "@/components/layout/FullScreenMenu";
import { GridOverlay } from "@/components/layout/GridOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { PerimeterNav } from "@/components/layout/PerimeterNav";

type SiteShellContextValue = {
  menuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
};

const SiteShellContext = createContext<SiteShellContextValue | null>(null);

export function useSiteShell() {
  const context = useContext(SiteShellContext);
  if (!context) {
    throw new Error("useSiteShell must be used within SiteShell");
  }
  return context;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <SiteShellContext.Provider
      value={{
        menuOpen,
        toggleMenu: () => setMenuOpen((open) => !open),
        closeMenu: () => setMenuOpen(false),
      }}
    >
      <GridOverlay />
      <PageTransition />
      <CustomCursor />
      <Navbar onMenuToggle={() => setMenuOpen((open) => !open)} menuOpen={menuOpen} />
      <FullScreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="relative z-10">{children}</div>
      <PerimeterNav />
    </SiteShellContext.Provider>
  );
}
