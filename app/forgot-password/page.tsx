"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPasswordAction, type AuthState } from "@/app/auth/actions";

const initialState: AuthState = {
  message: null,
};

export default function ForgotPasswordPage() {
  const [state, formAction, pending] = useActionState(
    forgotPasswordAction,
    initialState,
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8">
        <h1 className="mb-3 text-3xl font-bold">Forgot your password?</h1>

        <p className="mb-6 text-slate-300">
          Enter your email address and we will send you a link to reset your
          password.
        </p>

        {!state.success && (
          <form action={formAction} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block font-medium">
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-950 p-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-lg bg-blue-800 p-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
            >
              {pending ? "Sending..." : "Send reset link"}
            </button>
          </form>
        )}

        {state.message && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-5 rounded-lg border p-3 text-sm ${
              state.success
                ? "border-green-600 bg-green-950 text-green-300"
                : "border-red-600 bg-red-950 text-red-300"
            }`}
          >
            {state.message}
          </p>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="text-blue-300 underline hover:text-blue-200"
          >
            Back to login
          </Link>
        </div>
      </section>
    </main>
  );
}
