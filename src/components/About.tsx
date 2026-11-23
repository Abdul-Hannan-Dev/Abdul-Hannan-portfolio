import { Check } from "lucide-react";
import { about, expertise } from "@/data/content";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">About</p><h2 className="h2 mt-3 max-w-2xl">Automation that keeps working after I log off.</h2></Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-stretch">
          <Reveal className="space-y-5 text-slate-300 leading-relaxed">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <ul className="space-y-3 pt-2">
              {about.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm">
                  <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:self-start">
            {expertise.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05}>
                <div className="card h-full p-5 transition hover:border-accent/40">
                  <Icon name={e.icon} className="h-5 w-5 text-accent" />
                  <h3 className="mt-3 font-display font-medium text-white">{e.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
