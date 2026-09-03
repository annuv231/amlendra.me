import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  EnvelopeSimple,
  LinkedinLogo,
  MapPin,
  Cloud,
  Robot,
  Certificate,
  ArrowRight,
  PawPrint,
} from "@phosphor-icons/react";
import { PawMark, ScatteredPaws } from "./PawMark.jsx";
import { PawCount } from "./PawCount.jsx";
import { LOCAL_FLAG, readCount } from "./pawCount.js";

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  { id: "intro", label: "Intro" },
  { id: "problem", label: "Problem" },
  { id: "journey", label: "Journey" },
  { id: "now", label: "Now" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    title: "Automation platform",
    items:
      "UiPath Orchestrator, Robots, Studio, Assistant: install, upgrade, migration, licensing, governance, DEV/UAT/PROD design, Automation Cloud.",
  },
  {
    title: "AI & agentic",
    items:
      "Agentic automation, GenAI workflows, human-in-the-loop, UiPath AI Center, Process Intelligence, Communications Mining.",
  },
  {
    title: "Scripting",
    items: "PowerShell, Python, Shell for platform ops, health checks, cleanup, and runbooks.",
  },
  {
    title: "Cloud & network",
    items:
      "AWS, Azure (certified). IaaS/VMs, hybrid and SaaS, load balancers, DNS, TLS, firewall and proxy troubleshooting.",
  },
  {
    title: "CI/CD & IaC",
    items: "Azure DevOps, Jenkins, GitHub Actions, Puppet, NuGet packages, Planview (Tasktop).",
  },
  {
    title: "Monitoring & ITSM",
    items: "Nagios, Splunk, UiPath diagnostics, Windows Event Viewer, ServiceNow, Jira, Confluence.",
  },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readTheme() {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export default function App() {
  const [active, setActive] = useState("intro");
  const [progress, setProgress] = useState(0);
  const [dark, setDark] = useState(readTheme);
  const [visits, setVisits] = useState(null);
  const rootRef = useRef(null);

  function applyTheme(nextDark) {
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    setDark(nextDark);
  }

  function toggleTheme() {
    applyTheme(!document.documentElement.classList.contains("dark"));
  }

  const themeLabel = dark ? "Switch to light theme" : "Switch to dark theme";

  useEffect(() => {
    let cancelled = false;
    const local =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    const already = Boolean(localStorage.getItem(LOCAL_FLAG));
    const increment = !local && !already;

    readCount(increment)
      .then((value) => {
        if (cancelled) return;
        if (increment) localStorage.setItem(LOCAL_FLAG, "1");
        setVisits(value);
      })
      .catch(() => {
        if (!cancelled) setVisits(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);

      const ids = NAV.map((item) => item.id);
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".grid-item", {
        opacity: 0,
        scale: 0.92,
        y: 16,
        duration: 0.4,
        stagger: { each: 0.06, from: "start", grid: "auto" },
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".skill-grid", start: "top 82%" },
      });

      gsap.utils.toArray(".chapter").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 16,
          duration: 0.4,
          ease: "power1.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="paw-field relative min-h-screen">
      <ScatteredPaws onToggle={toggleTheme} label={themeLabel} visits={visits} />

      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>

      <div
        className="pointer-events-none fixed top-0 left-0 z-50 h-1 bg-paw"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-label="Reading progress"
      />

      <header className="sticky top-0 z-40 border-b-[3px] border-primary bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="paw-toggle flex min-w-11 cursor-pointer flex-col items-center text-paw"
              onClick={toggleTheme}
              aria-label={themeLabel}
              aria-pressed={dark}
              title={themeLabel}
            >
              <PawPrint size={28} weight="fill" aria-hidden="true" />
              <PawCount value={visits} className="mt-0.5 text-[11px]" />
            </button>
            <a href="#intro" className="cursor-pointer text-primary">
              <span className="font-display text-2xl font-bold leading-none">Amlendra</span>
            </a>
          </div>
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`cursor-pointer px-3 py-2 text-sm font-bold uppercase tracking-wide transition-colors duration-200 ${
                  active === item.id ? "bg-primary text-on-primary" : "text-secondary hover:bg-muted"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:amlendra231@gmail.com"
            className="inline-flex cursor-pointer items-center gap-2 bg-accent px-3 py-2 text-sm font-bold text-on-accent transition-opacity duration-200 hover:opacity-90 md:px-4"
          >
            <EnvelopeSimple size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Write me</span>
          </a>
        </div>
      </header>

      <aside className="pointer-events-none fixed top-1/2 left-3 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
        {NAV.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="pointer-events-auto cursor-pointer"
            aria-label={item.label}
          >
            <PawMark
              className={`h-5 w-5 transition-opacity duration-200 ${
                active === item.id ? "text-paw opacity-100" : "text-primary opacity-25"
              }`}
            />
          </a>
        ))}
        <PawCount value={visits} className="pointer-events-none text-[10px]" />
      </aside>

      <main>
        <section id="intro" className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 md:px-6 md:pt-20">
          <p className="font-display text-2xl text-paw-ink md:text-3xl">nine lives of uptime</p>
          <div className="mt-2 grid items-end gap-8 lg:grid-cols-[1.4fr_0.8fr]">
            <div>
              <h1 className="text-[clamp(3.2rem,10vw,7.5rem)] leading-[0.85] font-bold tracking-tight text-primary">
                Amlendra
              </h1>
              <p className="mt-3 font-display text-3xl text-paw-ink md:text-4xl">
                who likes to build stuff
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary md:text-xl">
                UiPath platform specialist in New Delhi. I keep Orchestrator estates on AWS and Azure
                healthy: upgrades, licensing, governance, and the 2 a.m. escalations that actually close.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3 text-sm font-bold text-secondary">
                <li className="flex items-center gap-2 border-[3px] border-primary bg-card px-3 py-2">
                  <MapPin size={16} aria-hidden="true" />
                  New Delhi, India
                </li>
                <li className="border-[3px] border-primary bg-card px-3 py-2">5+ years RPA ops</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:amlendra231@gmail.com"
                  className="inline-flex cursor-pointer items-center gap-2 bg-accent px-6 py-3 font-bold text-on-accent transition-opacity duration-200 hover:opacity-90"
                >
                  Email amlendra231@gmail.com
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com/in/amlendra"
                  className="inline-flex cursor-pointer items-center gap-2 border-[3px] border-primary bg-transparent px-6 py-3 font-bold text-primary transition-colors duration-200 hover:bg-muted"
                  rel="noreferrer"
                  target="_blank"
                >
                  <LinkedinLogo size={20} aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="relative border-[3px] border-primary bg-cream p-6 stamp">
              <button
                type="button"
                className="paw-toggle absolute -top-5 -right-3 flex cursor-pointer flex-col items-center text-paw"
                onClick={toggleTheme}
                aria-label={themeLabel}
                aria-pressed={dark}
                title={themeLabel}
              >
                <PawMark className="h-12 w-12" />
                <PawCount value={visits} className="mt-0.5 text-[11px]" />
              </button>
              <p className="font-display text-3xl text-paw-ink">currently</p>
              <p className="mt-2 text-xl font-bold">Senior RPA Administrator</p>
              <p className="text-secondary">FCM Travel India · Apr 2025 to Present</p>
              <dl className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Robots</dt>
                  <dd className="text-3xl font-bold">30+</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Processes</dt>
                  <dd className="text-3xl font-bold">100+</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Orchestrators</dt>
                  <dd className="text-3xl font-bold">8</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Functions</dt>
                  <dd className="text-3xl font-bold">4</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="problem" className="chapter border-t-[3px] border-primary bg-primary text-on-primary">
          <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
            <p className="font-display text-3xl text-paw">chapter 01</p>
            <h2 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">
              Platforms fail quietly until they don’t.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-primary/75">
              Enterprise RPA is not a laptop Studio install. It is Orchestrator estates, robot farms,
              certificates that expire on a Friday, licenses that drift, and bot failures that look
              like “the process” until you open Windows Event Viewer.
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-primary/75">
              I own that layer: health checks across servers, web apps, databases and VMs, catching
              storage and capacity risk before production feels it.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex cursor-pointer items-center gap-2 border-[3px] border-paw px-5 py-3 font-bold text-paw transition-colors duration-200 hover:bg-paw hover:text-primary"
            >
              Need a platform owner
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="journey" className="chapter mx-auto max-w-6xl px-4 py-20 md:px-6">
          <p className="font-display text-3xl text-paw-ink">chapter 02 · the long stretch</p>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl">Tata Consultancy Services</h2>
          <p className="mt-1 text-lg text-secondary">
            System Engineer, RPA Platform and Cloud Infrastructure · May 2021 to Apr 2025 · New Delhi
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-secondary">
            Four years with FCTG Travel group: platform engineering beside client architects,
            then the cloud move that earned Star of the Month.
          </p>

          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              "Azure DevOps CI/CD cut RPA deployment time by 70% with automated NuGet rollouts. Design presented to client leadership.",
              "Puppet standardized Orchestrator and Robot upgrades across 100+ servers for the enterprise rollout.",
              "PowerShell + Puppet automated 90% of recurring log-cleanup; Nagios watched RPA cloud servers.",
              "Led on-prem RPA to AWS/Azure: assessment, cutover, post-migration validation.",
              "Confluence runbooks so the client team could onboard without waiting on a hero.",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 border-[3px] border-primary bg-card p-5"
              >
                <button
                  type="button"
                  className="paw-toggle mt-1 flex shrink-0 cursor-pointer flex-col items-center text-paw"
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                >
                  <PawMark className="h-5 w-5" />
                  <PawCount value={visits} className="mt-0.5 text-[9px]" />
                </button>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <a
            href="#now"
            className="mt-8 inline-flex cursor-pointer items-center gap-2 font-bold text-paw-ink transition-opacity duration-200 hover:opacity-80"
          >
            See where that landed
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>

        <section id="now" className="chapter border-t-[3px] border-primary bg-cream">
          <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
            <p className="font-display text-3xl text-paw-ink">chapter 03 · landing on my feet</p>
            <h2 className="mt-2 text-4xl font-bold md:text-5xl">FCM Travel India</h2>
            <p className="mt-1 text-lg text-secondary">
              Senior RPA Administrator (UiPath) · Apr 2025 to Present
            </p>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <article className="border-[3px] border-primary bg-card p-6 stamp">
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <Robot size={24} aria-hidden="true" />
                  Estate owner
                </h3>
                <p className="mt-3 leading-relaxed text-secondary">
                  End-to-end Orchestrator across DEV/UAT/PROD: 30+ robots, 100+ processes, 8
                  Orchestrator tenants, 4 business functions. Primary technical contact for
                  automation stakeholders.
                </p>
              </article>
              <article className="border-[3px] border-primary bg-card p-6 stamp-paw">
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <Cloud size={24} aria-hidden="true" />
                  Hybrid cloud
                </h3>
                <p className="mt-3 leading-relaxed text-secondary">
                  UiPath on AWS and Azure: hybrid connectivity, load balancers, DNS, certificate
                  renewals, server performance. Upgrades with impact assessment, readiness checks,
                  and rollback, with minimum unplanned downtime.
                </p>
              </article>
            </div>
            <ul className="mt-6 space-y-3">
              <li className="border-l-4 border-paw pl-4 text-secondary">
                Governance and licensing automation cut manual licensing effort by 30%.
              </li>
              <li className="border-l-4 border-paw pl-4 text-secondary">
                Bot failures and Orchestrator connectivity diagnosed from UiPath and Windows logs;
                UiPath Product Support escalations driven to closure.
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-8 inline-flex cursor-pointer items-center gap-2 bg-primary px-5 py-3 font-bold text-on-primary transition-opacity duration-200 hover:opacity-90"
            >
              Let’s talk platforms
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 md:px-6" aria-labelledby="skills-heading">
          <p className="font-display text-3xl text-paw-ink">toolkit, not a laundry list</p>
          <h2 id="skills-heading" className="mt-2 text-4xl font-bold">
            Technical skills
          </h2>
          <div className="skill-grid mt-10 grid gap-0 border-[3px] border-primary md:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((skill) => (
              <article
                key={skill.title}
                className="grid-item border-primary bg-card p-6 md:border-r-[3px] md:border-b-[3px]"
              >
                <h3 className="font-bold">{skill.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{skill.items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t-[3px] border-primary" aria-labelledby="proof-heading">
          <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
            <h2 id="proof-heading" className="text-4xl font-bold">
              Stamps of proof
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <article className="border-[3px] border-primary bg-card p-6">
                <Certificate size={28} aria-hidden="true" />
                <h3 className="mt-3 font-bold">Certifications</h3>
                <ul className="mt-3 space-y-2 text-secondary">
                  <li>UiPath Certified Infrastructure Engineer Professional</li>
                  <li>AWS Cloud Practitioner</li>
                  <li>Azure Fundamentals (AZ-900)</li>
                </ul>
              </article>
              <article className="border-[3px] border-paw bg-cream p-6">
                <button
                  type="button"
                  className="paw-toggle flex cursor-pointer flex-col items-start text-paw"
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                  aria-pressed={dark}
                >
                  <PawPrint size={28} weight="fill" aria-hidden="true" />
                  <PawCount value={visits} className="mt-1 text-[11px]" />
                </button>
                <h3 className="mt-3 font-bold">Awards</h3>
                <ul className="mt-3 space-y-2 text-secondary">
                  <li>Rising Star @ FCM (2026)</li>
                  <li>Star of the Month, TCS (2023), cloud RPA migration</li>
                  <li>On the Spot Award ×3, TCS</li>
                </ul>
              </article>
              <article className="border-[3px] border-primary bg-card p-6">
                <h3 className="font-bold">Education</h3>
                <p className="mt-3 text-secondary">
                  B.Tech, Computer Science &amp; Engineering
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bundelkhand Institute of Engineering and Technology, Jhansi · Aug 2016 to Sep 2020
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="chapter border-t-[3px] border-primary bg-primary text-on-primary">
          <div className="mx-auto max-w-6xl px-4 py-24 md:px-6">
            <p className="font-display text-4xl text-paw">the last paw print</p>
            <h2 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">
              If your Orchestrator estate needs a grown-up, write.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-on-primary/75">
              New Delhi. Reach me on email or LinkedIn.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:amlendra231@gmail.com"
                className="inline-flex cursor-pointer items-center gap-2 bg-accent px-6 py-4 text-lg font-bold text-on-accent transition-opacity duration-200 hover:opacity-90"
              >
                <EnvelopeSimple size={22} aria-hidden="true" />
                amlendra231@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/amlendra"
                className="inline-flex cursor-pointer items-center gap-2 border-[3px] border-on-primary px-6 py-4 text-lg font-bold transition-colors duration-200 hover:bg-on-primary hover:text-primary"
                rel="noreferrer"
                target="_blank"
              >
                <LinkedinLogo size={22} aria-hidden="true" />
                linkedin.com/in/amlendra
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-primary bg-background px-4 py-6 text-sm text-secondary md:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2">
            <button
              type="button"
              className="paw-toggle inline-flex cursor-pointer flex-col items-center text-paw"
              onClick={toggleTheme}
              aria-label={themeLabel}
              aria-pressed={dark}
              title={themeLabel}
            >
              <PawMark className="h-4 w-4" />
              <PawCount value={visits} className="mt-0.5 text-[10px]" />
            </button>
            Amlendra · UiPath platform · New Delhi
          </p>
        </div>
      </footer>
    </div>
  );
}
