"use client";

import { useEffect, useRef } from "react";

/** Scroll distance (px) after which the nav bar gets its solid backdrop. */
const THRESHOLD = 8;

/**
 * The nav's backdrop bar. At the top of the page the nav is floating pills over
 * the hero; once the page scrolls, the header gets `data-scrolled` and this layer
 * fades in behind the pills (globals.css `.nav-backdrop`), so content no longer
 * shows through the gaps between them. Decorative: aria-hidden, no focusable parts.
 * Without JS the header simply keeps the floating-pill look.
 */
export function NavBackdrop() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const header = ref.current?.parentElement;
    if (!header) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      header.toggleAttribute("data-scrolled", window.scrollY > THRESHOLD);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", update);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref} aria-hidden className="nav-backdrop" />;
}
