"use client";

import { useEffect, useState } from "react";

const BOOT_LINES = [
  "$ axilo",
  "[axilo] resolving global core at ~/.axilo/ ...",
  "[axilo] loading connection.js — universal API gateway",
  "[axilo] loading tools.js — schema execution registry",
  "[axilo] session channel open — temperature 0.3",
  "[axilo] orchestrator ready. workspace untouched.",
];

function useTypedBoot() {
  const [lines, setLines] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let li = 0;
    let ci = 0;
    let current = "";
    const out = [];
    const tick = () => {
      if (li >= BOOT_LINES.length) {
        setDone(true);
        return;
      }
      const target = BOOT_LINES[li];
      if (ci < target.length) {
        current = target.slice(0, ci + 1);
        setLines([...out, current]);
        ci++;
        setTimeout(tick, 14 + Math.random() * 20);
      } else {
        out.push(target);
        li++;
        ci = 0;
        current = "";
        setTimeout(tick, 180);
      }
    };
    const t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, []);

  return { lines, done };
}

const NAV = [
  { href: "#highlights", label: "Highlights" },
  { href: "#architecture", label: "Architecture" },
  { href: "#manual", label: "Manual" },
  { href: "#internals", label: "Internals" },
  { href: "#troubleshooting", label: "Troubleshooting" },
];

const HIGHLIGHTS = [
  {
    tag: "01",
    title: "Hidden system core",
    body:
      "The entire orchestration stack lives globally in ~/.axilo/, so your active project directories stay untouched by tooling files.",
  },
  {
    tag: "02",
    title: "Global flag injection",
    body:
      "One binary, axilo, exposes native routing flags — --add-model, --delete-model, --clear-sessions — from any current working directory.",
  },
  {
    tag: "03",
    title: "Interactive multi-turn engine",
    body:
      "A self-contained terminal loop running at a deterministic low temperature (0.3), with greeting bypass channels and a fail-safe validator for incoming stream chunks.",
  },
  {
    tag: "04",
    title: "Swarm & tool delegation",
    body:
      "A pluggable, schema-based tool execution layer with recursive build monitoring, self-healing builds, child sub-agent spawning, and detached process lifecycles.",
  },
  {
    tag: "05",
    title: "Universal provider compliance",
    body:
      "Built-in history payload restructuring enforces strict alternating role arrays, so any remote gateway's formatting rules are satisfied automatically.",
  },
];

const ARCHITECTURE = [
  { path: "$PREFIX/bin/axilo", purpose: "Global binary shortcut managing routing flags, callable from any working directory." },
  { path: "~/.axilo/agent.js", purpose: "Main orchestrator: the terminal loop and tool execution system." },
  { path: "~/.axilo/connection.js", purpose: "Universal API gateway layer, with streaming choice hooks." },
  { path: "~/.axilo/add_model.js", purpose: "Interactive console wizard for entering full API credentials." },
  { path: "~/.axilo/del_model.js", purpose: "Interactive indexed listing panel for dropping configured cores." },
  { path: "~/.axilo/tools.js", purpose: "Modular tool schema execution registry." },
  { path: "~/.axilo/skills/", purpose: "Markdown archive tracking ingested design rules and platform guidelines." },
  { path: "~/.axilo/sessions/", purpose: "Workspace directory holding runtime multi-turn historical logs." },
  { path: "~/.axilo/imp_memo.md", purpose: "Persistent global memory injected directly into the system context." },
  { path: "~/.axilo/experience.md", purpose: "Self-improvement engine tracking automated lessons learned." },
];

const COMMANDS = [
  {
    cmd: "axilo",
    title: "Launch the runtime conductor",
    body: "Boots the interactive orchestrator loop directly from your current workspace.",
  },
  {
    cmd: "axilo --add-model",
    title: "Interactive model credential addition",
    body: "Launches a wizard to securely input a model name, ID, custom base endpoint URL, API key, and token ceilings into the encrypted global scope.",
  },
  {
    cmd: "axilo --delete-model",
    title: "Interactive model core drop",
    body: "Brings up a numbered selector (1 to max) to safely remove specific model configuration entries.",
  },
  {
    cmd: "axilo --clear-sessions",
    title: "Purge all cached contexts",
    body: "Cleans out workspace trace files, wiping old or uninitialized session tracking blocks.",
  },
];

export default function Home() {
  const { lines, done } = useTypedBoot();

  return (
    <main className="min-h-screen bg-void text-paper">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-line/80 bg-void/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-mono-tight text-sm font-semibold tracking-widest text-paper">
            <span className="text-phosphor">~/.</span>axilo
          </a>
          <nav className="hidden gap-7 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-slate transition hover:text-phosphor">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="https://github.com/satyabratadey10-a11y/AxilO-AGENT"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-phosphordim px-3 py-1.5 text-xs font-mono-tight text-phosphor transition hover:bg-phosphor/10"
          >
            View source ↗
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden border-b border-line">
        <div className="grid-overlay absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-slate">
              <span className="h-1.5 w-1.5 rounded-full bg-phosphor" />
              Terminal-first · Termux &amp; POSIX native
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">
              An agent that runs
              <br />
              <span className="text-phosphor text-glow">where you already are.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-slate">
              AxilO AGENT is an elite, autonomous AI orchestrator and runtime engineered
              for terminal-first workflows, swarm delegation, and native execution on
              Termux (Android/aarch64) and standard POSIX environments — with its entire
              stack hidden inside a single global directory.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#manual"
                className="rounded-md bg-phosphor px-5 py-2.5 text-sm font-semibold text-void transition hover:bg-phosphor/90"
              >
                Read the manual
              </a>
              <a
                href="https://github.com/satyabratadey10-a11y/AxilO-AGENT"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line px-5 py-2.5 text-sm text-paper transition hover:border-phosphordim hover:text-phosphor"
              >
                GitHub repository
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="path-chip">~/.axilo/</span>
              <span className="path-chip">$PREFIX/bin/axilo</span>
              <span className="path-chip">zero-trail execution</span>
            </div>
          </div>

          {/* Terminal boot signature */}
          <div className="card-panel relative rounded-xl p-5 font-mono-tight text-[13px] shadow-2xl shadow-black/40">
            <div className="mb-3 flex items-center gap-2 border-b border-line pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-phosphor/70" />
              <span className="ml-2 text-xs text-slate">termux — axilo</span>
            </div>
            <div className="h-[210px] overflow-hidden">
              {lines.map((l, i) => (
                <div key={i} className={l.startsWith("$") ? "text-paper" : "text-phosphor/90"}>
                  {l}
                </div>
              ))}
              {done && (
                <div className="mt-2 text-paper">
                  $ <span className="animate-blink">▍</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section id="highlights" className="border-b border-line px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionEyebrow label="What it does" />
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Five things that make AxilO different</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((h) => (
              <div key={h.tag} className="card-panel rounded-lg p-6">
                <div className="font-mono-tight text-xs text-phosphordim">{h.tag}</div>
                <h3 className="mt-3 text-base font-semibold text-paper">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section id="architecture" className="border-b border-line px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionEyebrow label="Under the hood" />
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Architecture &amp; project layout</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
            The framework hides every component inside the root configuration layer, so
            nothing leaks into the folders you actually work in.
          </p>
          <div className="mt-8 overflow-hidden rounded-lg border border-line">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-panel">
                  <th className="px-5 py-3 font-mono-tight text-xs uppercase tracking-wider text-slate">Global path</th>
                  <th className="px-5 py-3 font-mono-tight text-xs uppercase tracking-wider text-slate">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {ARCHITECTURE.map((row, i) => (
                  <tr key={row.path} className={i % 2 === 0 ? "bg-void" : "bg-panel/40"}>
                    <td className="whitespace-nowrap px-5 py-3 font-mono-tight text-phosphor">{row.path}</td>
                    <td className="px-5 py-3 text-slate">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MANUAL */}
      <section id="manual" className="border-b border-line px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionEyebrow label="Manual" />
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Setup &amp; global command usage</h2>

          <div className="mt-8 card-panel rounded-lg p-6">
            <h3 className="text-sm font-semibold text-paper">Typical setup</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              The README documents runtime usage rather than a packaging script, so treat
              this as general Node.js CLI setup — check{" "}
              <code className="path-chip">package.json</code> in the repository for any
              project-specific install script before you rely on it in production.
            </p>
            <ol className="mt-4 space-y-3 text-sm text-slate">
              <li>
                <span className="font-mono-tight text-phosphor">1.</span> Clone the
                repository:{" "}
                <code className="path-chip">git clone https://github.com/satyabratadey10-a11y/AxilO-AGENT.git</code>
              </li>
              <li>
                <span className="font-mono-tight text-phosphor">2.</span> Install
                dependencies inside the cloned folder:{" "}
                <code className="path-chip">npm install</code>
              </li>
              <li>
                <span className="font-mono-tight text-phosphor">3.</span> Link or copy the
                entry script so the <code className="path-chip">axilo</code> command
                resolves globally to <code className="path-chip">$PREFIX/bin/axilo</code>{" "}
                on your system (Termux's <code className="path-chip">$PREFIX</code> is{" "}
                <code className="path-chip">/data/data/com.termux/files/usr</code>).
              </li>
              <li>
                <span className="font-mono-tight text-phosphor">4.</span> Run{" "}
                <code className="path-chip">axilo --add-model</code> once to register your
                first provider credentials before starting the orchestrator.
              </li>
            </ol>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {COMMANDS.map((c) => (
              <div key={c.cmd} className="card-panel rounded-lg p-5">
                <div className="font-mono-tight rounded-md bg-black/40 px-3 py-2 text-sm text-phosphor">
                  {c.cmd}
                </div>
                <h4 className="mt-3 text-sm font-semibold text-paper">{c.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNALS */}
      <section id="internals" className="border-b border-line px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionEyebrow label="Fail-safes" />
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">System configurations &amp; fail-safes</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card-panel rounded-lg p-6">
              <h3 className="text-sm font-semibold text-paper">Stream disconnection shield</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                The streaming channel validates every incoming text chunk inside{" "}
                <code className="path-chip">connection.js</code>, blocking empty API
                frames from throwing an exception when a remote streaming socket drops
                unexpectedly.
              </p>
              <pre className="mt-4 overflow-x-auto scrollbar-thin rounded-md bg-black/50 p-4 text-xs leading-relaxed text-phosphor">
{`if (chunk && chunk.choices &&
    chunk.choices[0] && chunk.choices[0].delta) {
  const content = chunk.choices[0].delta.content || "";
  fulltext += content;
}`}
              </pre>
            </div>

            <div className="card-panel rounded-lg p-6">
              <h3 className="text-sm font-semibold text-paper">Role alternation array flattening</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                To satisfy strict multi-turn validation on remote gateways, historical
                message arrays are parsed into alternating sequences automatically. Any
                consecutive entries sharing a role are merged, guaranteeing a fault-free
                request regardless of provider.
              </p>
              <pre className="mt-4 overflow-x-auto scrollbar-thin rounded-md bg-black/50 p-4 text-xs leading-relaxed text-amber">
{`[System Instruction] + [User Prompt]
        ⇢ [Assistant Output] + [User Prompt]`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* TROUBLESHOOTING */}
      <section id="troubleshooting" className="border-b border-line px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionEyebrow label="Support" />
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Troubleshooting</h2>

          <div className="mt-8 space-y-4">
            <FaqRow
              q="Module not found errors"
              a={<>If the system complains about a missing dependency, run <code className="path-chip">npm install openai</code> inside the <code className="path-chip">~/.axilo</code> home layer.</>}
            />
            <FaqRow
              q="Empty file generation logs"
              a="Make sure your agent models are configured to run with structured JSON syntax payloads. If an endpoint drops the format, check the terminal trace boards to locate the target logs."
            />
            <FaqRow
              q="Environment API dropouts"
              a="If the server returns empty payloads or authorization failures, confirm your shell environment holds active authentication values for the API provider you selected."
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-sm text-slate md:flex-row md:items-center">
          <div className="font-mono-tight">
            <span className="text-phosphor">~/.</span>axilo — built from the README of{" "}
            <a
              href="https://github.com/satyabratadey10-a11y/AxilO-AGENT"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-phosphordim hover:text-phosphor"
            >
              satyabratadey10-a11y/AxilO-AGENT
            </a>
          </div>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-phosphor">Back to top</a>
            <a
              href="https://github.com/satyabratadey10-a11y/AxilO-AGENT/issues"
              target="_blank"
              rel="noreferrer"
              className="hover:text-phosphor"
            >
              Report an issue
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionEyebrow({ label }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-phosphordim" />
      <span className="font-mono-tight text-xs uppercase tracking-widest text-phosphor">{label}</span>
    </div>
  );
}

function FaqRow({ q, a }) {
  return (
    <div className="card-panel rounded-lg p-5">
      <h3 className="text-sm font-semibold text-paper">{q}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{a}</p>
    </div>
  );
}
