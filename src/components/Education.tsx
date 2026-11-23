import { GraduationCap, BookOpen } from "lucide-react";
import { education, training } from "@/data/content";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Education & learning</p><h2 className="h2 mt-3">Formal studies and hands-on training.</h2></Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-medium text-white"><GraduationCap size={20} className="text-accent" aria-hidden /> Academic qualifications</h3>
            <ol className="mt-5 space-y-4 border-l border-line pl-6">
              {education.map((e) => (
                <li key={e.title} className="relative">
                  <span className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
                  <Reveal><div className="card p-5">
                    <p className="text-sm text-accent-soft">{e.period}</p>
                    <h4 className="mt-1 font-display font-medium text-white">{e.title}</h4>
                    <p className="text-sm text-slate-400">{e.place}</p>
                    {e.note && <p className="mt-2 text-xs text-slate-500">{e.note}</p>}
                  </div></Reveal>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-medium text-white"><BookOpen size={20} className="text-accent" aria-hidden /> Training programs</h3>
            <ul className="mt-5 space-y-4">
              {training.map((t) => (
                <li key={t.title}>
                  <Reveal><div className="card p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-display font-medium text-white">{t.title}</h4>
                      <span className="text-sm text-accent-soft">{t.year}</span>
                    </div>
                    <p className="text-sm text-slate-400">{t.place}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.text}</p>
                  </div></Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
