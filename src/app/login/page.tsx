import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata = { title: "Sign in" };

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-[480px] flex-col px-5 pb-32 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
          Sign in
        </p>
        <h1 className="font-display text-5xl leading-[0.98] tracking-[var(--display-tracking,-0.02em)]">
          Welcome back.
        </h1>

        <div className="mt-10 rounded-2xl border border-charcoal/[0.08] bg-cream p-6">
          {hasClerk ? (
            <ClerkSignIn />
          ) : (
            <NotConfigured kind="sign-in" />
          )}
        </div>

        <p className="mt-6 text-sm text-charcoal/60">
          New here?{" "}
          <Link href="/signup" className="underline hover:text-charcoal">
            Create an account
          </Link>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  );
}

async function ClerkSignIn() {
  const { SignIn } = await import("@clerk/nextjs");
  return (
    <SignIn
      appearance={{
        elements: {
          rootBox: "w-full",
          card: "shadow-none bg-transparent",
        },
      }}
    />
  );
}

function NotConfigured({ kind }: { kind: "sign-in" | "sign-up" }) {
  return (
    <div className="space-y-3 text-sm text-charcoal/75">
      <p className="font-medium text-charcoal">Auth isn&apos;t configured yet.</p>
      <p>
        Add your Clerk keys to <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">.env.local</code>{" "}
        — both <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> and <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">CLERK_SECRET_KEY</code> — and the {kind === "sign-in" ? "sign-in" : "sign-up"} form will render here.
      </p>
      <ol className="list-decimal pl-5 text-charcoal/60">
        <li>Create a project at clerk.com</li>
        <li>Copy keys into <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">.env.local</code></li>
        <li>Restart <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">pnpm dev</code></li>
      </ol>
    </div>
  );
}
