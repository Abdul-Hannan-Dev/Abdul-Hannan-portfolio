import Image from "next/image";
import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/content";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-glow/25 blur-[120px]" aria-hidden />
      <div className="container-x relative grid items-center gap-12 pb-4 sm:pb-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="chip inline-flex items-center gap-2">
              <MapPin size={13} aria-hidden /> {profile.location}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              {profile.name}
              <span className="mt-2 block bg-gradient-to-r from-accent-soft to-cyan2 bg-clip-text text-transparent">
                {profile.title}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{profile.intro}</p>
            <p className="mt-3 text-sm text-slate-500">{profile.tagline}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">View Projects <ArrowDown size={16} aria-hidden /></a>
            <a href={profile.cv} download className="btn-ghost"><Download size={16} aria-hidden /> Download CV</a>
            <a href="#contact" className="btn-ghost"><Mail size={16} aria-hidden /> Get in touch</a>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full border border-line p-2.5 text-slate-300 transition hover:border-accent/60 hover:text-white">
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-full border border-line p-2.5 text-slate-300 transition hover:border-accent/60 hover:text-white">
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full border border-line p-2.5 text-slate-300 transition hover:border-accent/60 hover:text-white">
              <Mail className="h-5 w-5" aria-hidden />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative mx-auto aspect-[9/11] w-full max-w-[380px]">
            <div className="absolute -inset-3 rounded-[2rem] border border-line" aria-hidden />
            <div className="absolute inset-0 overflow-hidden rounded-[1.6rem] border border-line bg-gradient-to-b from-ink-700 to-ink-950 shadow-[0_30px_80px_-30px_rgba(47,91,214,0.55)]">
              <Image src="/images/profile.png" alt="Portrait of Abdul Hannan" fill priority sizes="(max-width: 1024px) 80vw, 380px" className="object-cover object-bottom" />
            </div>
          </div>
        </Reveal>
      </div>

    </section>
  );
}
