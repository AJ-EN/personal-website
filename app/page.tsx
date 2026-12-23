type Project = {
  title: string;
  years: string;
  description: string;
  href?: string;
};

const selectedWork: Project[] = [
  {
    title: "EvoSell",
    years: "2026",
    // Add href: "https://..." here once an unlisted demo video URL is ready.
    description:
      "Custom WhatsApp Business API lead-capture and follow-up backends handling 50 to 75 daily buyer chats with daily owner summary reports across five word-of-mouth Indian B2B clients. Now being packaged into a repeatable IndiaMART-to-WhatsApp product.",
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
      "Local-inference cardiovascular risk screening prototype combining client-side camera vitals (rPPG), Gemma 4 via Ollama, and genomic lookup tables.",
  },
  {
    title: "MedPredict AI",
    years: "2026",
    href: "https://github.com/AJ-EN/medpredict-AI",
    description:
      "Causal medicine demand forecasting platform using weather regressors. First Runner-Up, Government of Rajasthan, TiE Rajasthan, and IndiaAI.",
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
          <a href="mailto:ayushjangid110@gmail.com" className={linkClass}>
            ayushjangid110@gmail.com
          </a>{" "}
          •{" "}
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
            systems and software engineering independently. Today I am building
            EvoSell, starting from custom WhatsApp lead-capture backends running
            for five Indian manufacturing and trading businesses and turning
            them into a repeatable IndiaMART-to-WhatsApp product.
          </p>
          <p>
            Outside EvoSell, I build local-first healthcare prototypes, offline
            inference harnesses, and applied software designed to run reliably
            under real-world hardware and connectivity constraints.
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

      {/* Earlier */}
      <section className="mt-10 pt-6 border-t border-border">
        <h2 className="text-xs font-mono uppercase tracking-wider text-fg-muted mb-3">
          Earlier
        </h2>

        <p className="text-sm text-fg-secondary leading-relaxed">
          <a
            href="https://github.com/AJ-EN/AI-Prosthetic-Optimizer-YUVAi2025"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg underline decoration-border-strong underline-offset-4 hover:decoration-fg transition-colors"
          >
            AI Prosthetic Co-Designer ↗
          </a>
          : multi-objective genetic algorithm (NSGA-II) with physics-informed
          constraints for prosthetic socket design (2025).
        </p>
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
