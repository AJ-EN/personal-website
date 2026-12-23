type Project = {
  title: string;
  years: string;
  description: string;
  href?: string;
};

const selectedWork: Project[] = [
  {
    title: "EvoSell Automation Services",
    years: "2026",
    description:
      "Production multi-tenant WhatsApp Business API lead capture, automated follow-ups, and analytics dashboards operating for five Indian B2B manufacturing and trading businesses.",
  },
  {
    title: "SilicoTrack",
    years: "2026",
    href: "https://silicotrack.vercel.app",
    description:
      "Offline-capable occupational health triage and immutable ledger prototype for sandstone mine workers. Evaluation finalist, Rajasthan Innovation Challenge.",
  },
  {
    title: "CardiacAI",
    years: "2026",
    href: "https://cardiac-ai-quest.vercel.app",
    description:
      "Local-inference cardiovascular risk screening app combining client-side camera vitals (rPPG), Gemma 4 via Ollama, and genomic lookup tables.",
  },
  {
    title: "MedPredict AI",
    years: "2026",
    href: "https://github.com/AJ-EN/medpredict-AI",
    description:
      "Causal medicine demand forecasting platform using weather regressors. First Runner-Up, Government of Rajasthan, TiE Rajasthan, and IndiaAI.",
  },
  {
    title: "ConcisAI",
    years: "2025",
    href: "https://concisai.com",
    description:
      "Voice AI mock interview and mentor dialogue platform built with Next.js, VAPI, and Gemini.",
  },
  {
    title: "AI Prosthetic Co-Designer",
    years: "2025",
    href: "https://github.com/AJ-EN/AI-Prosthetic-Optimizer-YUVAi2025",
    description:
      "Multi-objective genetic algorithm (NSGA-II) with physics-informed constraints to reduce prosthetic manufacturing costs.",
  },
];

const linkClass =
  "underline decoration-border-strong underline-offset-4 hover:text-fg hover:decoration-fg transition-colors";

export default function Home() {
  return (
    <main className="max-w-[620px] mx-auto px-6 py-16 md:py-24">
      {/* Header */}
      <header>
        <h1 className="font-serif text-3xl md:text-4xl font-normal text-fg tracking-[-0.02em]">
          Ayush Jangid
        </h1>

        <p className="mt-3 text-xs font-mono text-fg-muted leading-relaxed">
          Jaipur, India •{" "}
          <a
            href="https://github.com/AJ-EN"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            github.com/AJ-EN
          </a>{" "}
          •{" "}
          <a
            href="https://x.com/jangidaayus"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            x.com/jangidaayus
          </a>
        </p>

        <div className="mt-8 space-y-4 text-[15px] text-fg-secondary leading-relaxed">
          <p>
            I skipped traditional university after high school to study computer
            systems and software engineering independently. Today I run EvoSell
            Automation Services, building and maintaining WhatsApp Business API
            lead capture, automated follow-ups, and analytics for five Indian
            manufacturing and trading businesses.
          </p>
          <p>
            Outside client work, I build field-tested healthcare screening
            tools, local-first inference harnesses, and applied software
            designed to run reliably under real-world hardware, power, and
            connectivity constraints.
          </p>
        </div>
      </header>

      {/* Selected Work */}
      <section className="mt-14 pt-10 border-t border-border">
        <h2 className="font-serif text-xl font-normal text-fg mb-6">
          Selected Work
        </h2>

        <div className="space-y-6">
          {selectedWork.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </div>
      </section>

      {/* Operating Principles */}
      <section className="mt-14 pt-10 border-t border-border">
        <h2 className="font-serif text-xl font-normal text-fg mb-5">
          Operating Principles
        </h2>

        <ol className="list-decimal list-outside pl-5 text-sm text-fg-secondary leading-relaxed space-y-3">
          <li>
            Deploy where the work happens. If a system breaks when the network
            drops or power fluctuates, it is a prototype, not software.
          </li>
          <li>
            Solve the bottleneck, not the hype. Small businesses rarely need
            vague AI agents; they need deterministic, reliable WhatsApp lead
            capture and follow-up workflows.
          </li>
          <li>
            Engineering is accountability. Build with robust local fallback,
            thorough telemetry, and obvious failure states.
          </li>
        </ol>
      </section>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-border flex items-center justify-between gap-4 text-xs font-mono text-fg-muted">
        <span>© 2026 Ayush Jangid</span>
        <a
          href="https://x.com/jangidaayus"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg transition-colors"
        >
          @jangidaayus
        </a>
      </footer>
    </main>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const titleClasses =
    "text-[15px] font-medium text-fg underline decoration-border-strong underline-offset-4 hover:decoration-fg transition-colors";

  return (
    <article>
      <div className="flex items-baseline justify-between gap-4">
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-baseline gap-1"
          >
            <span className={titleClasses}>{project.title}</span>
            <span
              aria-hidden="true"
              className="text-xs text-fg-muted group-hover:text-fg transition-colors"
            >
              ↗
            </span>
          </a>
        ) : (
          <span className="text-[15px] font-medium text-fg">
            {project.title}
          </span>
        )}
        <span className="text-xs font-mono tabular-nums text-fg-muted shrink-0">
          {project.years}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-fg-secondary leading-relaxed">
        {project.description}
      </p>
    </article>
  );
}
