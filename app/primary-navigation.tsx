"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function PrimaryNavigation({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    function close() {
      nav.current?.querySelectorAll("details[open]").forEach(menu => menu.removeAttribute("open"));
      setExpanded(false);
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target) && !toggle.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const open = nav.current?.querySelector<HTMLDetailsElement>("details[open]");
      if (open) {
        open.open = false;
        open.querySelector("summary")?.focus();
      } else if (expanded) {
        close();
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  return <>
    <button ref={toggle} className="nav-toggle" type="button" aria-controls="primary-links" aria-expanded={expanded}
      onClick={() => setExpanded(!expanded)}><span aria-hidden="true">☰</span> Menu</button>
    <nav ref={nav} id="primary-links" aria-label="Main navigation" data-expanded={expanded}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) {
          nav.current?.querySelectorAll("details[open]").forEach(menu => menu.removeAttribute("open"));
          setExpanded(false);
        }
      }}>{children}</nav>
    <noscript><style>{`@media(max-width:1000px){.nav .nav-toggle{display:none}.nav #primary-links{display:flex}}`}</style></noscript>
  </>;
}
