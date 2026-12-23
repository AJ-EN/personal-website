import Link from "next/link";
import type { Metadata } from "next";
import { ThemeToggle } from "../../components/theme-toggle";

export const metadata: Metadata = {
  title: "Building Passkey-Powered Solana Wallets with LazorKit | Ayush Jangid",
  description:
    "Learn how to build passkey-powered Solana wallets with LazorKit. No seed phrases, gasless transactions, and seamless user onboarding.",
  openGraph: {
    title: "Building Passkey-Powered Solana Wallets with LazorKit",
    description:
      "Learn how to build passkey-powered Solana wallets with LazorKit. No seed phrases, gasless transactions.",
    url: "/blog/lazorkit-passkey-wallets",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ayush Jangid — Independent Systems Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Building Passkey-Powered Solana Wallets with LazorKit",
    description:
      "Learn how to build passkey-powered Solana wallets with LazorKit. No seed phrases, gasless transactions.",
    creator: "@jangidaayus",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ayush Jangid — Independent Systems Builder",
      },
    ],
  },
};

export default function LazorKitBlogPost() {
  return (
    <main className="max-w-[680px] mx-auto px-6 py-12 md:py-20 min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between gap-4 border-b border-border pb-6 mb-12">
        <Link
          href="/"
          className="text-xs font-mono text-fg-muted hover:text-fg transition-colors"
        >
          ← Back
        </Link>
        <ThemeToggle />
      </header>

      {/* Article */}
      <article>
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-fg leading-tight">
          Building Passkey-Powered Solana Wallets with LazorKit
        </h1>

        {/* Meta */}
        <div className="text-xs font-mono text-fg-muted mt-3 mb-10">
          January 2026 • LazorKit Bounty
        </div>

        {/* Content */}
        <div>
          <p className="text-base text-fg-secondary leading-relaxed mb-6">
            It&apos;s 2026 and blockchain UX is still broken. Users need to install
            wallet apps, write down seed phrases, and pay gas fees before they
            can do anything. The technology has advanced, but the onboarding
            hasn&apos;t.
          </p>

          <p className="text-base text-fg-secondary leading-relaxed mb-10">
            When Solana validators added passkey algorithm support in June 2025,
            it opened a door. LazorKit is one of the libraries walking through
            it.
          </p>

          {/* The Problem */}
          <h2 className="text-lg font-medium tracking-[-0.02em] text-fg mb-4 mt-12">
            The Problem
          </h2>

          <p className="text-fg-secondary mb-4">
            Traditional wallet flow:
          </p>

          <ol className="list-decimal list-inside text-fg-secondary space-y-2 mb-6 pl-4">
            <li>Install a browser extension or app</li>
            <li>Generate a keypair</li>
            <li>Write down a 12-24 word seed phrase</li>
            <li>Store it securely (forever)</li>
            <li>Fund the wallet with SOL for gas</li>
            <li>Finally... do something</li>
          </ol>

          <p className="text-fg-secondary mb-8">
            Every step is a drop-off point. Most users never make it past step
            3.
          </p>

          {/* The Solution */}
          <h2 className="text-lg font-medium tracking-[-0.02em] text-fg mb-4 mt-12">
            The Solution
          </h2>

          <p className="text-fg-secondary mb-6">
            Passkeys (WebAuthn/FIDO2) are the same technology banks use for
            authentication. Your device&apos;s secure enclave stores the key. You
            authenticate with a fingerprint or face scan.
          </p>

          <p className="text-fg-secondary mb-4">LazorKit uses this to:</p>

          <ul className="list-disc list-inside text-fg-secondary space-y-2 mb-6 pl-4">
            <li>Create a Smart Wallet (Program Derived Address) on Solana</li>
            <li>Sign transactions without exposing any private key</li>
            <li>Pay gas fees via a Paymaster (users don&apos;t need SOL)</li>
          </ul>

          <p className="text-fg-secondary mb-4">New user flow:</p>

          <ol className="list-decimal list-inside text-fg-secondary space-y-2 mb-8 pl-4">
            <li>Click &quot;Connect with Passkey&quot;</li>
            <li>Use FaceID/TouchID</li>
            <li>Done. Wallet created.</li>
          </ol>

          {/* What I Built */}
          <h2 className="text-lg font-medium tracking-[-0.02em] text-fg mb-4 mt-12">
            What I Built
          </h2>

          <p className="text-fg-secondary mb-4">
            A production-ready starter template demonstrating:
          </p>

          <ul className="list-disc list-inside text-fg-secondary space-y-2 mb-6 pl-4">
            <li>
              <strong className="font-medium text-fg">
                Passkey authentication
              </strong>
              : No seed phrases, no extensions
            </li>
            <li>
              <strong className="font-medium text-fg">
                Gasless transactions
              </strong>
              : SOL and USDC transfers without holding gas tokens
            </li>
            <li>
              <strong className="font-medium text-fg">
                Session persistence
              </strong>
              : Sessions survive page refreshes and browser restarts
            </li>
            <li>
              <strong className="font-medium text-fg">
                Auto ATA creation
              </strong>
              : USDC transfers automatically create recipient token accounts
            </li>
          </ul>

          <p className="text-fg-secondary mb-8">
            The entire demo is ~15 files. Clean architecture, typed hooks,
            reusable components.
          </p>

          {/* Key Implementation Details */}
          <h2 className="text-lg font-medium tracking-[-0.02em] text-fg mb-4 mt-12">
            Key Implementation Details
          </h2>

          <h3 className="text-base font-medium text-fg mb-3 mt-8">
            Provider Setup
          </h3>

          <pre className="bg-surface border border-border rounded-sm p-4 overflow-x-auto text-sm font-mono text-fg-secondary mb-8">
            <code>
              {`<LazorkitProvider
  rpcUrl="https://api.devnet.solana.com"
  portalUrl="https://portal.lazor.sh"
  paymasterConfig={{
    paymasterUrl: "https://kora.devnet.lazorkit.com"
  }}
>
  {children}
</LazorkitProvider>`}
            </code>
          </pre>

          <h3 className="text-base font-medium text-fg mb-3 mt-8">
            Gasless Transaction
          </h3>

          <pre className="bg-surface border border-border rounded-sm p-4 overflow-x-auto text-sm font-mono text-fg-secondary mb-6">
            <code>
              {`const instruction = SystemProgram.transfer({
  fromPubkey: smartWalletPubkey,
  toPubkey: new PublicKey(recipient),
  lamports: 0.001 * LAMPORTS_PER_SOL,
});
// User signs with passkey, Paymaster pays gas
const signature = await signAndSendTransaction({
  instructions: [instruction],
});`}
            </code>
          </pre>

          <p className="text-fg-secondary mb-8">
            The user never needs SOL for gas. The Paymaster handles it.
          </p>

          {/* Try It */}
          <h2 className="text-lg font-medium tracking-[-0.02em] text-fg mb-4 mt-12">
            Try It
          </h2>

          <ul className="space-y-3 mb-8">
            <li>
              <span className="text-fg-muted">Live Demo: </span>
              <a
                href="https://lazorkit-passkey-gasless-demo-beta.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-fg underline decoration-border-strong underline-offset-4 hover:decoration-fg transition-colors"
              >
                lazorkit-passkey-gasless-demo-beta.vercel.app
              </a>
            </li>
            <li>
              <span className="text-fg-muted">Source: </span>
              <a
                href="https://github.com/AJ-EN/lazorkit-passkey-gasless-demo"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-fg underline decoration-border-strong underline-offset-4 hover:decoration-fg transition-colors"
              >
                github.com/AJ-EN/lazorkit-passkey-gasless-demo
              </a>
            </li>
          </ul>

          <p className="text-fg-secondary mb-8">
            The repo includes 4 step-by-step tutorials covering passkey
            creation, gasless transactions, session persistence, and mainnet
            deployment.
          </p>

          {/* Why This Matters */}
          <h2 className="text-lg font-medium tracking-[-0.02em] text-fg mb-4 mt-12">
            Why This Matters
          </h2>

          <p className="text-fg-secondary mb-6">
            Blockchain adoption isn&apos;t a technology problem anymore. It&apos;s a UX
            problem.
          </p>

          <p className="text-fg-secondary mb-6">
            Every time we remove a step from onboarding, we 10x the potential
            user base. Passkeys + gasless transactions remove the two biggest
            barriers: seed phrases and gas fees.
          </p>

          <p className="text-fg-secondary mb-8 font-medium">
            The primitives exist. Now we build.
          </p>

          {/* Footer Note */}
          <div className="border-t border-border pt-6 mt-12">
            <p className="text-fg-muted text-sm italic">
              This project was built for the LazorKit Bounty (Dec 2025 - Jan
              2026).
            </p>
          </div>
        </div>
      </article>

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
