import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { navItems, skillGroups, interests, socialLinks, projectRepoLink, type Stage } from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saba Hameed — BS Cyber Security Student Portfolio" },
      { name: "description", content: "Saba Hameed, first-semester BS Cyber Security student at Air University, Islamabad. Skills, projects and learning journey." },
      { property: "og:title", content: "Saba Hameed — BS Cyber Security Student Portfolio" },
      { property: "og:description", content: "Learning journey, skills and projects of a first-semester cyber security student." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const section = `${container} border-t border-border/60 py-16 sm:py-20 lg:py-24`;

function Label({ n, text }: { n: string; text: string }) {
  return (
    <p className="font-mono text-xs font-medium tracking-widest text-accent sm:text-sm">
      {n} <span className="text-primary">//</span> {text}
    </p>
  );
}

function Heading({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <div className="mb-8 max-w-3xl sm:mb-10">
      <Label n={n} text={label} />
      <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

const stageStyle: Record<Stage, string> = {
  Learning: "border-sage text-accent",
  Exploring: "border-sage bg-sage/20 text-accent",
  Practicing: "border-peach text-skill",
  "Building Projects": "border-peach bg-peach/40 text-skill",
  "Using Daily": "border-peach bg-peach/60 text-skill",
};

const card = "rounded-xl border border-border bg-card transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 motion-reduce:transform-none";
const projectCard = `${card} flex min-h-80 flex-col p-6 sm:p-8`;

const socialButton =
  "flex min-h-11 items-center gap-2.5 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/5 hover:text-accent motion-reduce:transform-none";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <nav aria-label="Main" className={`${container} relative flex items-center justify-between py-4`}>
        <a href="#home" className="font-mono text-lg font-bold">
          saba<span className="text-accent">.</span>hameed
        </a>
        <button
          type="button"
          className="min-h-11 rounded-md border border-border px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul id="nav-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto border-b border-border bg-background px-4 pb-4 md:static md:flex md:max-h-none md:flex-row md:overflow-visible md:border-0 md:bg-transparent md:p-0`}>
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-accent md:block md:min-h-0"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-card focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section id="home" className={`${container} grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16 lg:py-32`}>
          <div>
            <Label n="00" text="home" />
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="mt-2 block text-accent">Saba Hameed</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A BS Cyber Security student learning security, networking and web development.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-foreground">View Projects</a>
              <a href="#contact" className="rounded-md border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10">Contact Me</a>
            </div>
          </div>
          <div className="surface-ink overflow-hidden rounded-xl border border-border bg-navy shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-destructive/80" />
              <span className="h-3 w-3 rounded-full bg-primary/60" />
              <span className="h-3 w-3 rounded-full bg-accent/70" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">terminal</span>
            </div>
            <div className="p-5 font-mono text-sm leading-7">
              <p><span className="text-accent">$</span> whoami</p>
              <p className="text-muted-foreground">saba_hameed</p>
              <p className="mt-2"><span className="text-accent">$</span> cat profile.txt</p>
              <p><span className="text-primary">program:</span> BS Cyber Security</p>
              <p><span className="text-primary">semester:</span> First</p>
              <p><span className="text-primary">university:</span> Air University, Islamabad</p>
              <p className="mt-2"><span className="text-accent">$</span> <span className="animate-pulse">_</span></p>
            </div>
          </div>
        </section>

        <section id="about" className={section}>
          <Heading n="01" label="about" title="About Me" />
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>I'm Saba, a first-semester BS Cyber Security student at Air University, Islamabad. I'm at the beginning of my journey and focused on building strong fundamentals.</p>
              <p>I'm curious about how computers and networks work and how to keep them safe. Alongside my coursework I'm learning web development, starting with this website.</p>
            </div>
            <div className={`${card} p-6`}>
              <h3 className="font-semibold">Interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <li key={i} className="rounded-full border border-sage bg-sage/20 px-3 py-1 text-sm text-accent">{i}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="education" className={section}>
          <Heading n="02" label="education" title="Education" />
          <article className={`${card} relative p-6 sm:p-8`}>
            <div className="absolute inset-y-6 left-0 w-1 rounded-r bg-sage" aria-hidden="true" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
              <div className="min-w-0">
                <h3 className="text-xl font-bold">BS Cyber Security</h3>
                <p className="mt-1 text-muted-foreground">Air University, Islamabad</p>
                <p className="mt-3 text-sm text-muted-foreground">Currently in: First Semester</p>
              </div>
              <span className="w-fit shrink-0 rounded-full border border-peach bg-peach/40 px-3 py-1 font-mono text-sm text-foreground">2026 – Present</span>
            </div>
          </article>
        </section>

        <section id="skills" className={section}>
          <Heading n="03" label="skills" title="Skills I'm Developing" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <article key={g.title} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-sage bg-sage/20 text-accent" aria-hidden="true">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug tracking-tight">{g.title}</h3>
                    <p className="mt-1 font-mono text-xs tracking-wide text-muted-foreground">{g.subtitle}</p>
                  </div>
                </div>
                <ul className="mt-5">
                  {g.skills.map((s, i) => (
                    <li
                      key={s.name}
                      className={`flex items-center justify-between gap-x-3 py-3 ${i > 0 ? "border-t border-border/70" : ""}`}
                    >
                      <span className="min-w-0 flex-1 break-words">{s.name}</span>
                      <span className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs ${stageStyle[s.stage]}`}>{s.stage}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            <span className="text-accent">Learning</span> = studying the basics · <span className="text-accent">Exploring</span> = trying it out · <span className="text-skill">Practicing</span> = using it in exercises · <span className="text-skill">Building Projects</span> = using it in real projects · <span className="text-skill">Using Daily</span> = part of everyday work
          </p>
        </section>

        <section id="projects" className={section}>
          <Heading n="04" label="projects" title="Projects" />
          <div className="grid gap-6 md:grid-cols-2">
            <article className={projectCard}>
              <p className="font-mono text-xs text-primary">CS181L ICT Lab</p>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight">Personal Portfolio Website</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">A responsive single-page portfolio built for the CS181L ICT Lab to introduce myself and share my learning journey.</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {["HTML", "CSS", "JavaScript", "GitHub", "Netlify"].map((t) => (
                  <li key={t} className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-secondary-foreground">{t}</li>
                ))}
              </ul>
              <a
                href={projectRepoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-fit rounded-md border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/10"
              >
                View on GitHub
              </a>
            </article>
            <article className={`${projectCard} border-dashed`}>
              <p className="font-mono text-xs text-primary">// future project</p>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight">Next project coming soon</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">New lab work will be added here as it's completed.</p>
            </article>
          </div>
        </section>

        <section id="certifications" className={section}>
          <Heading n="05" label="certifications" title="Certifications & Achievements" />
          <div className="rounded-xl border-2 border-dashed border-border p-8 text-center">
            <p className="font-mono text-accent">Coming soon</p>
          </div>
        </section>

        <section id="contact" className={section}>
          <Heading n="06" label="contact" title="Get in Touch" />
          <p className="max-w-xl text-muted-foreground">Instructors, classmates and internship reviewers are welcome to reach out.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={socialButton}
              >
                <s.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{s.label}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="surface-ink border-t border-border bg-navy">
        <div className={`${container} flex flex-col items-center gap-4 py-6 text-center text-sm text-muted-foreground`}>
          <div className="flex items-center gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
                className="grid h-11 w-11 place-items-center rounded-lg border border-border transition duration-200 hover:border-accent/60 hover:text-accent"
              >
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p>© {new Date().getFullYear()} Saba Hameed · Built for the CS181L ICT Lab</p>
        </div>
      </footer>
    </div>
  );
}
