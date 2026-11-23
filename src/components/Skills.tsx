import { skillGroups } from "@/data/content";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="section border-t border-line bg-ink-900/40">
      <div className="container-x">
        <Reveal><p className="eyebrow">Technical skills</p><h2 className="h2 mt-3">The stack behind the work.</h2></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <div className="card h-full p-6 transition hover:border-accent/40">
                <h3 className="font-display text-lg font-medium text-white">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
