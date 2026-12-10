import Image from "next/image";
import Header from "@/components/Header";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Timeline from "@/components/Timeline";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import { profile as p, site, skills, projects, experience, education, certifications, achievements, research } from "@/lib/content";

const socials = ([["Email", `mailto:${p.email}`], ["Facebook", p.links.facebook], ["LinkedIn", p.links.linkedin], ["GitHub", p.links.github]] as [string, string][]).filter(([, h]) => h);

export default function Home() {
  return (
    <>
      <Header name={p.name} />
      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-accent2/10 blur-3xl" />
          <div className="container-x relative grid items-center gap-12 py-16 sm:py-24 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="chip">B.A. in English · {p.university}</p>
              <h1 className="font-display mt-6 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
                Hi, I&apos;m {p.first}. I turn ideas into <span className="text-accent">clear words</span>.
              </h1>
              <p className="mt-3 text-sm font-medium uppercase tracking-widest text-muted">{p.role}</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{p.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">Get in touch</a>
                <a href={site.cv} download className="btn-ghost">Download CV</a>
                <a href="#experience" className="btn-ghost">View experience</a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                {socials.map(([l, h]) => (
                  <li key={l}><a className="underline-offset-4 hover:text-accent hover:underline" href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="mx-auto w-full max-w-sm">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-line">
                <Image src="/profile.webp" alt={`Portrait of ${p.name}`} width={1000} height={680} priority sizes="(min-width:768px) 380px, 90vw"
                  className="h-full w-full object-cover object-[58%_15%]" />
              </div>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="About" title="A little about me">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4 leading-relaxed text-muted">{p.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}</div>
            <Reveal className="card h-fit p-6">
              <h3 className="font-display text-lg">Interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{p.interests.map((i) => <li key={i} className="chip">{i}</li>)}</ul>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="What I bring">
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} className="card p-6">
                <h3 className="font-display text-lg">{s.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{s.items.map((x) => <li key={x} className="chip">{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Selected work">
          <div className="grid gap-5 md:grid-cols-2">{projects.map((pr) => <ProjectCard key={pr.title} p={pr} />)}</div>
        </Section>

        <Section id="experience" eyebrow="Experience" title="Experience & involvement">
          <Timeline items={experience} />
        </Section>

        <Section id="education" eyebrow="Education" title="Academic background">
          <div className="grid gap-5 md:grid-cols-3">
            {education.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent2">{e.period}</p>
                <h3 className="font-display mt-2 text-lg">{e.title}</h3>
                <p className="mt-1 text-sm text-muted">{e.org}</p>
                <p className="mt-3 text-sm">{e.note}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="certifications" eyebrow="Certifications" title="Courses & training">
          <div className="grid gap-5 sm:grid-cols-2">
            {certifications.map((c) => (
              <Reveal key={c.title} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent2">{c.year}</p>
                <h3 className="font-display mt-2 text-lg">{c.title}</h3>
                <p className="mt-1 text-sm text-muted">{c.issuer} · {c.result}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Achievements" title="Highlights">
          <div className="grid gap-5 md:grid-cols-3">
            {achievements.map((a) => (
              <Reveal key={a.title} className="card border-t-2 border-t-accent p-6">
                <h3 className="font-display text-lg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.detail}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="research" eyebrow="Research" title="Research interests">
          <Reveal>
            <p className="max-w-2xl text-muted">{research.note}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{research.themes.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          </Reveal>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's connect">
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal className="space-y-4 text-muted">
              <p>I&apos;m open to internships, research opportunities, and professional networking. The quickest way to reach me is by email.</p>
              <ul className="space-y-2 text-sm">
                <li><a className="text-fg hover:text-accent" href={`mailto:${p.email}`}>{p.email}</a></li>
                {p.phone && <li><a className="text-fg hover:text-accent" href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a></li>}
                {socials.slice(1).map(([l, h]) => <li key={l}><a className="text-fg hover:text-accent" href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a></li>)}
              </ul>
            </Reveal>
            <Reveal><ContactForm email={p.email} /></Reveal>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {p.name}. Built with Next.js, TypeScript, Tailwind CSS & Framer Motion.
      </footer>
    </>
  );
}
