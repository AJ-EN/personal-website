import Link from "next/link";
import { ThemeToggle } from "./components/theme-toggle";

export default function Home() {
  return (
    <main className="max-w-[680px] mx-auto px-6 py-12 md:py-20 min-h-screen">
      {/* Top header bar */}
      <header className="flex items-center justify-between gap-4 border-b border-border pb-6 mb-16">
        <span className="text-sm font-medium text-fg tracking-tight">
          Ayush Jangid
        </span>

        <nav aria-label="Primary" className="flex items-center gap-4">
          <a
            href="https://x.com/jangidaayus"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-fg-muted hover:text-fg transition-colors"
          >
            X
          </a>
          <a
            href="https://github.com/AJ-EN"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-fg-muted hover:text-fg transition-colors"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="w-px h-3 bg-border" />
          <ThemeToggle />
        </nav>
      </header>

      {/* Hero */}
      <section>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-signal"
          />
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-fg-muted">
            JAIPUR, IN
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-fg mt-4">
          Ayush Jangid
        </h1>

        <p className="text-sm font-mono text-fg-secondary mt-2">
          Independent Systems Builder
        </p>

        <p className="text-base text-fg-secondary leading-relaxed mt-4 max-w-[54ch]">
          Focused on building and stress-testing real systems under constraints.
        </p>
      </section>

      {/* 01 / BUILDING */}
      <section className="mt-16">
        <h2 className="text-[11px] font-mono uppercase tracking-[0.14em] text-fg-muted pb-3 border-b border-border">
          01 / BUILDING
        </h2>

        <div>
          <RepoLink
            href="https://github.com/AJ-EN/medpredict-AI"
            name="MedPredict AI"
            description="Clinical risk prediction with multi-modal fusion"
          />
          <RepoLink
            href="https://github.com/AJ-EN/mockmate"
            name="mockmate"
            description="AI-powered interview practice system"
          />
          <RepoLink
            href="https://github.com/AJ-EN/AI-Prosthetic-Optimizer-YUVAi2025"
            name="AI-Prosthetic-Optimizer"
            description="Prosthetic control optimization using ML"
          />
        </div>
      </section>

      {/* 02 / HOW I THINK */}
      <section className="mt-16">
        <h2 className="text-[11px] font-mono uppercase tracking-[0.14em] text-fg-muted pb-3 border-b border-border">
          02 / HOW I THINK
        </h2>

        <div>
          <ThinkingRow index="01">
            Start from first principles. Most failures trace back to
            unexamined assumptions.
          </ThinkingRow>
          <ThinkingRow index="02">
            Constraints are features. They reveal what actually matters.
          </ThinkingRow>
          <ThinkingRow index="03">
            Build for the failure case. Systems that can’t fail gracefully don’t scale.
          </ThinkingRow>
        </div>
      </section>

      {/* 03 / WRITING */}
      <section className="mt-16">
        <h2 className="text-[11px] font-mono uppercase tracking-[0.14em] text-fg-muted pb-3 border-b border-border">
          03 / WRITING
        </h2>

        <div>
          <Link
            href="/blog/lazorkit-passkey-wallets"
            className="py-4 border-b border-border flex items-baseline justify-between gap-4 group"
          >
            <div>
              <span className="text-sm font-medium text-fg group-hover:underline underline-offset-4">
                Building Passkey-Powered Solana Wallets with LazorKit
              </span>
              <p className="text-sm text-fg-muted mt-1">
                Passkey authentication and gasless transactions on Solana
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-fg-muted group-hover:text-fg transition-colors shrink-0">
              JAN 2026
            </span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 pt-6 border-t border-border flex items-center justify-between gap-4 text-xs font-mono text-fg-muted">
        <span>© {new Date().getFullYear()} Ayush Jangid</span>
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

function ThinkingRow({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border py-4 grid grid-cols-[2.5rem_1fr] gap-4 items-baseline">
      <span className="text-xs font-mono tabular-nums text-fg-muted">
        {index}
      </span>
      <p className="text-sm md:text-[15px] text-fg-secondary leading-relaxed">
        {children}
      </p>
    </div>
  );
}

function RepoLink({
  href,
  name,
  description,
}: {
  href: string;
  name: string;
  description: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="py-4 border-b border-border flex items-baseline justify-between gap-4 group"
    >
      <div>
        <span className="text-sm font-medium text-fg group-hover:underline underline-offset-4">
          {name}
        </span>
        <p className="text-sm text-fg-muted mt-1">{description}</p>
      </div>
      <span
        aria-hidden="true"
        className="text-xs font-mono text-fg-muted group-hover:text-fg transition-colors shrink-0"
      >
        ↗
      </span>
    </a>
  );
}
