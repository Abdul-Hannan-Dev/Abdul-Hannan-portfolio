import { Download, Mail, Phone, MapPin } from "lucide-react";
import { profile } from "@/data/content";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  const rows = [
    { icon: <Mail size={18} aria-hidden />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone size={18} aria-hidden />, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: <LinkedinIcon className="h-[18px] w-[18px]" />, label: "LinkedIn", value: "abdul-hannan-muhammad-rizwan", href: profile.linkedin },
    { icon: <GithubIcon className="h-[18px] w-[18px]" />, label: "GitHub", value: "Abdul-Hannan-Dev", href: profile.github },
  ];
  return (
    <section id="contact" className="section border-t border-line bg-ink-900/40">
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent-glow/30 blur-[90px]" aria-hidden />
            <p className="eyebrow relative">Contact</p>
            <h2 className="h2 relative mt-3 max-w-xl">Have a workflow that eats your team's time? Let's automate it.</h2>
            <p className="relative mt-4 max-w-xl text-slate-300">I'm open to automation, AI agent and integration work. Email is the fastest way to reach me.</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary"><Mail size={16} aria-hidden /> Email me</a>
              <a href={profile.cv} download className="btn-ghost"><Download size={16} aria-hidden /> Download CV</a>
            </div>
            <ul className="relative mt-10 grid gap-3 sm:grid-cols-2">
              {rows.map((r) => (
                <li key={r.label}>
                  <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-line bg-ink-950/50 p-4 transition hover:border-accent/50">
                    <span className="text-accent">{r.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-500">{r.label}</span>
                      <span className="block truncate text-sm text-slate-200">{r.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="relative mt-6 flex items-center gap-2 text-sm text-slate-500"><MapPin size={15} aria-hidden /> {profile.location}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
