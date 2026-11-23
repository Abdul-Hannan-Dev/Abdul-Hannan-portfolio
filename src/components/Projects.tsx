import { ArrowUpRight, Target } from "lucide-react";
import { projects } from "@/data/content";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="section border-t border-line bg-ink-900/40">
      <div className="container-x">
        <Reveal><p className="eyebrow">Selected projects</p><h2 className="h2 mt-3 max-w-2xl">AI and data apps you can open and try.</h2></Reveal>
        <div className="mt-12 space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={0.03}>
              <article className="card group grid overflow-hidden transition hover:border-accent/40 md:grid-cols-[0.8fr_1.4fr]">
                <div className="relative flex min-h-[200px] items-center justify-center overflow-hidden bg-gradient-to-br from-ink-700 to-ink-950 p-8">
                  <div className="absolute inset-0 opacity-60 grid-bg" aria-hidden />
                  <div className="relative flex flex-col items-center gap-3 text-center">
                    <span className="rounded-2xl border border-line bg-ink-900/80 p-5 text-accent transition group-hover:scale-105 group-hover:text-accent-soft">
                      <Icon name={p.icon} className="h-9 w-9" />
                    </span>
                    <span className="eyebrow">{p.kind}</span>
                    <span className="text-xs text-slate-500">{p.date}</span>
                  </div>
                  <span className="absolute left-4 top-4 font-display text-sm text-slate-600">0{i + 1}</span>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold text-white">{p.name}</h3>
                  <p className="mt-2 flex gap-2 text-sm text-slate-400"><Target size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden /><span><span className="text-slate-300">Problem:</span> {p.problem}</span></p>
                  <p className="mt-4 leading-relaxed text-slate-300">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-400">
                    {p.features.map((f) => <li key={f} className="before:mr-2 before:text-accent before:content-['•']">{f}</li>)}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                  <div className="mt-6">
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      Live demo <ArrowUpRight size={16} aria-hidden />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
