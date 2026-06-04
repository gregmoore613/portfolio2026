"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap } from "@/lib/gsap/register";

export function useGsapContext(
  callback: (context: gsap.Context) => void,
  deps: unknown[] = [],
) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (!scope.current) return;

    const ctx = gsap.context(callback, scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
