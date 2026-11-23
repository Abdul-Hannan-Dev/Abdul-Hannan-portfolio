"use client";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "@/data/content";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? "" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [{ id: "top" }, ...links].forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-line bg-ink-950/80 backdrop-blur-xl" : ""}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-white">
          AH<span className="text-accent">.</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition ${active === l.id ? "bg-white/[0.07] text-white" : "text-slate-400 hover:text-white"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={profile.cv} download className="btn-ghost hidden !py-2 sm:inline-flex">
            <Download size={15} aria-hidden /> CV
          </a>
          <button
            className="rounded-full p-2 text-slate-200 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-slate-300 hover:bg-white/[0.05]">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.cv} download className="btn-primary mt-2 w-full">
              <Download size={15} aria-hidden /> Download CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
