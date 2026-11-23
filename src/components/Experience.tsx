import { experience } from "@/data/content";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Professional experience</p><h2 className="h2 mt-3">Where I've put automation to work.</h2></Reveal>
        <ol className="relative mt-12 space-y-8 border-l border-line pl-6 sm:pl-10">
          {experience.map((e, i) => (
            <li key={e.company} className="relative">
              <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-accent bg-ink-950 sm:-left-[47px]" aria-hidden />
              <Reveal delay={i * 0.05}>
                <article className="card p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-xl font-semibold text-white">{e.role} <span className="text-accent-soft">· {e.company}</span></h3>
                    <p className="text-sm text-slate-400">{e.period}</p>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{e.summary}</p>
                  <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-300 marker:text-accent/60">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
