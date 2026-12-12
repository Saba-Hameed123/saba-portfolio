import { useEffect, useState } from "react";
import { ChevronDown, Pause, Play } from "lucide-react";
import { heroRoles } from "@/components/portfolio/data";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;

function TypedRoles() {
  const [index, setIndex] = useState(0);
  const current = heroRoles[index] ?? "";
  // Server render and reduced-motion visitors get the first role in full.
  const [length, setLength] = useState(current.length);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let delay = TYPE_MS;
    let step: () => void;
    if (!deleting && length < current.length) {
      step = () => setLength((l) => l + 1);
    } else if (!deleting) {
      delay = HOLD_MS;
      step = () => setDeleting(true);
    } else if (length > 0) {
      delay = DELETE_MS;
      step = () => setLength((l) => l - 1);
    } else {
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % heroRoles.length);
      };
    }
    const id = setTimeout(step, delay);
    return () => clearTimeout(id);
  }, [playing, deleting, length, current.length]);

  const toggle = () => {
    if (playing) {
      // Stop on a complete phrase rather than a half-typed one.
      setDeleting(false);
      setLength(current.length);
    }
    setPlaying((p) => !p);
  };

  return (
    <div className="flex min-h-11 items-center justify-center gap-2 lg:justify-start">
      <p className="font-mono text-base font-medium text-accent sm:text-2xl">
        <span className="sr-only">{heroRoles.join(", ")}</span>
        <span aria-hidden="true">
          {current.slice(0, length)}
          <span className={`ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-accent ${playing ? "animate-pulse" : ""}`} />
        </span>
      </p>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause typing animation" : "Play typing animation"}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-accent"
      >
        {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

const fade = (ms: number) => ({ animationDelay: `${ms}ms` });

const profile = [
  ["program", "BS Cyber Security"],
  ["status", "Undergraduate"],
  ["university", "Air University, Islamabad"],
] as const;

function TerminalCard() {
  return (
    <div className="hero-fade w-full max-w-md" style={fade(620)}>
      <div className="hero-bob overflow-hidden rounded-2xl border border-border bg-card/70 text-left shadow-xl shadow-foreground/10 backdrop-blur-md">
        <div className="flex items-center gap-2 border-b border-border/70 px-4 py-3" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-dot-teal" />
          <span className="h-3 w-3 rounded-full bg-dot-rose" />
          <span className="h-3 w-3 rounded-full bg-dot-lavender" />
        </div>
        <div className="space-y-1.5 p-5 font-mono text-sm leading-relaxed text-foreground sm:p-6 sm:text-base">
          <p>$ whoami</p>
          <p className="text-muted-foreground">saba_hameed</p>
          <p className="pt-2">$ cat profile.txt</p>
          {profile.map(([label, value]) => (
            <p key={label} className="break-words">
              <span className="text-accent">{label}:</span> {value}
            </p>
          ))}
          <p className="pt-2" aria-hidden="true">
            $ <span className="hero-blink">_</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Hero({ container }: { container: string }) {
  return (
    <section id="home" className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-orb absolute -left-24 top-10 h-72 w-72 rounded-full bg-sage/45 blur-3xl sm:h-96 sm:w-96" />
        <div className="hero-orb hero-orb-slow absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-peach/50 blur-3xl sm:h-80 sm:w-80" />
        <div className="hero-orb hero-orb-reverse absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-sage/30 blur-3xl sm:h-72 sm:w-72" />
      </div>

      <div className={`${container} grid w-full flex-1 items-center gap-12 pb-12 pt-20 sm:pb-16 sm:pt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10`}>
        <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
          <div className="hero-fade relative" style={fade(0)}>
            <div className="hero-ring hero-glow absolute -inset-2 rounded-full blur-xl" aria-hidden="true" />
            <div className="hero-ring relative rounded-full p-1.5">
              <div
                role="img"
                aria-label="Avatar placeholder with the initials SH"
                className="grid h-28 w-28 place-items-center rounded-full bg-card text-4xl font-bold tracking-tight text-accent sm:h-36 sm:w-36 sm:text-5xl"
              >
                SH
              </div>
            </div>
          </div>

          <p className="hero-fade mt-8 font-mono text-xs font-medium tracking-widest text-accent sm:text-sm" style={fade(120)}>
            Welcome to my portfolio
          </p>
          <h1
            className="hero-fade mt-4 bg-linear-to-r from-foreground via-accent to-forest-soft bg-clip-text pb-2 text-5xl font-extrabold leading-[1.05] tracking-tight text-transparent sm:text-7xl lg:text-6xl xl:text-7xl"
            style={fade(220)}
          >
            Saba Hameed
          </h1>
          <div className="hero-fade mt-4" style={fade(320)}>
            <TypedRoles />
          </div>
          <p className="hero-fade mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl" style={fade(420)}>
            A BS Cyber Security student learning security, networking and web development.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" style={fade(520)}>
            <a
              href="#projects"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:shadow-lg motion-reduce:transform-none"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary transition duration-300 hover:-translate-y-0.5 hover:bg-primary/10 hover:shadow-lg motion-reduce:transform-none"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <TerminalCard />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to About"
        className="hero-fade mx-auto mb-6 grid h-11 w-11 place-items-center rounded-full border border-border bg-card/70 text-accent transition-colors hover:border-accent/60 hover:bg-secondary"
        style={fade(700)}
      >
        <ChevronDown className="h-5 w-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </a>
    </section>
  );
}
