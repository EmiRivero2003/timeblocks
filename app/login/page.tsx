import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to manage your personal TimeBlocks schedule.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto mb-10 max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white no-underline transition-colors hover:bg-slate-800"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m12 19-7-7 7-7M5 12h14" />
          </svg>
          Back to home
        </Link>
      </div>

      <h1 className="mb-3 text-center text-4xl font-bold">
        Sign in to Time<span className="text-blue-400">Blocks</span>
      </h1>

      <p className="mb-8 text-center text-slate-300">
        Welcome back. Make every hour count.
      </p>

      <AuthForm mode="login" />
    </main>
  );
}
