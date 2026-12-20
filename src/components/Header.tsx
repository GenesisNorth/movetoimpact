"use client";
import { Link } from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); setHidden(false); }, [path]);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last.current) < 6) return;
      setHidden(y > last.current && y > 120);
      last.current = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 821px)");
    const close = () => setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); document.documentElement.classList.remove("menu-open"); };
  }, [open]);

  return (
    <header className="header" data-hidden={hidden && !open} data-open={open}>
      <Link href="/" className="header-logo" aria-label="Move to Impact, home"><Logo /></Link>
      <button ref={toggle} className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav" className="nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={path === n.href || path + "/" === n.href ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link>
        ))}
        <Link href="/get-involved/#give" className="btn btn-o" onClick={() => setOpen(false)}>Give</Link>
      </nav>
    </header>
  );
}
