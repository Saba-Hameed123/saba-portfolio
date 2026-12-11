import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { navItems, skills, interests, contactLinks } from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saba Hameed — BS Cyber Security Student Portfolio" },
      { name: "description", content: "Saba Hameed, first-semester BS Cyber Security student at Air University, Islamabad. Learning journey, skills and projects." },
      { property: "og:title", content: "Saba Hameed — BS Cyber Security Student Portfolio" },
      { property: "og:description", content: "Learning journey, skills and projects of a first-semester cyber security student." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent-foreground">
        <span className="text-ring">//</span> {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-navy-foreground/10 bg-navy/95 text-navy-foreground backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#home" className="font-mono text-lg font-bold">
          saba<span className="text-accent">.</span>hameed
        </a>
        <button
          type="button"
          className="rounded-md border border-navy-foreground/30 px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul id="nav-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 bg-navy px-4 pb-4 md:static md:flex md:flex-row md:gap-1 md:p-0`}>
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-navy-foreground/85 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground"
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
        {/* Home */}
        <section id="home" className="bg-navy text-navy-foreground">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1.4fr_1fr] md:items-center md:py-28">
            <div>
              <p className="font-mono text-sm text-accent">&gt; hello, world</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Saba Hameed</h1>
              <p className="mt-3 text-lg font-medium text-navy-foreground/90">BS Cyber Security · First Semester</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-foreground/80 sm:text-lg">
                I'm a first-semester cyber security student at Air University, Islamabad, building my foundations in
                security, networking and web development — one lab at a time.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90">View projects</a>
                <a href="#contact" className="rounded-md border border-navy-foreground/40 px-5 py-3 text-sm font-semibold transition hover:bg-navy-foreground/10">Get in touch</a>
              </div>
            </div>
            <div aria-hidden="true" className="rounded-xl border border-navy-foreground/15 bg-navy-foreground/5 p-6 font-mono text-sm leading-7">
              <p className="text-navy-foreground/50">$ whoami</p>
              <p>saba_hameed</p>
              <p className="mt-2 text-navy-foreground/50">$ cat interests.txt</p>
              {interests.map((i) => <p key={i}><span className="text-accent">▸</span> {i}</p>)}
              <p className="mt-2 text-navy-foreground/50">$ status</p>
              <p>learning<span className="animate-pulse text-accent">_</span></p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="About me" title="Who I am" />
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm Saba, a first-semester BS Cyber Security student at the National Cyber Security Academy, Air University,
                Islamabad. I'm at the start of my journey and focused on building strong fundamentals.
              </p>
              <p>
                I'm curious about how systems and networks work — and how to keep them safe. Alongside my coursework I'm
                learning web development, which helps me understand the technology I'll one day help protect.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground">Areas of interest</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <li key={i} className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">{i}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="bg-muted">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <SectionHeading eyebrow="Education" title="Where I'm studying" />
            <article className="relative rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="absolute inset-y-6 left-0 w-1 rounded-r bg-accent" aria-hidden="true" />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-foreground">BS Cyber Security</h3>
                  <p className="mt-1 text-muted-foreground">Air University, Islamabad — National Cyber Security Academy</p>
                </div>
                <span className="w-fit shrink-0 rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">First Semester · In progress</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Expected graduation: <span className="italic">[Add year]</span></p>
            </article>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="Technical skills" title="What I'm currently learning" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <li key={s.name} className="rounded-xl border border-border bg-card p-5 transition hover:border-ring">
                <h3 className="font-semibold text-foreground">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.note}</p>
                <p className="mt-3 font-mono text-xs text-ring">status: learning</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section id="projects" className="bg-muted">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <SectionHeading eyebrow="Projects" title="Things I've built" />
            <div className="grid gap-6 md:grid-cols-2">
              <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="bg-navy p-6 font-mono text-sm text-navy-foreground" aria-hidden="true">
                  &lt;portfolio /&gt;<span className="text-accent"> // CS181L</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-foreground">Personal Portfolio Website</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">
                    This website — built for the CS181L ICT Lab to introduce myself and document my learning journey.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {["HTML", "CSS", "JavaScript", "Responsive design"].map((t) => (
                      <li key={t} className="rounded bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">{t}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex gap-4 text-sm font-semibold">
                    <a href="#home" className="text-primary underline-offset-4 hover:underline">Live site</a>
                    <a href={contactLinks.github} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">Source code (placeholder)</a>
                  </div>
                </div>
              </article>
              <article className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-8 text-center">
                <p className="font-mono text-sm text-ring">// coming soon</p>
                <h3 className="mt-2 font-semibold text-foreground">More projects on the way</h3>
                <p className="mt-2 text-sm text-muted-foreground">New lab work and projects will be added here as I complete them.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="Certifications & achievements" title="Milestones" />
          <div className="rounded-xl border border-border bg-card p-6 text-muted-foreground">
            No certifications or achievements listed yet. Genuine ones will be added here as they are earned.
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-navy text-navy-foreground">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">// Contact</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Let's connect</h2>
            <p className="mt-4 max-w-xl text-navy-foreground/80">
              I'm happy to hear from instructors, classmates and anyone offering learning or internship opportunities.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              <li><a href={contactLinks.github} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-navy-foreground/20 p-4 transition hover:bg-navy-foreground/10"><span className="block text-sm text-navy-foreground/60">GitHub</span><span className="font-semibold">[your-username]</span></a></li>
              <li><a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-navy-foreground/20 p-4 transition hover:bg-navy-foreground/10"><span className="block text-sm text-navy-foreground/60">LinkedIn</span><span className="font-semibold">[your-profile]</span></a></li>
              <li><div className="rounded-lg border border-navy-foreground/20 p-4"><span className="block text-sm text-navy-foreground/60">Email</span><span className="font-semibold">[Add a public email if you wish]</span></div></li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-center text-sm text-navy-foreground/60">
        <div className="border-t border-navy-foreground/10 px-4 py-6">
          © {new Date().getFullYear()} Saba Hameed · Built for the CS181L ICT Lab
        </div>
      </footer>
    </div>
  );
}
