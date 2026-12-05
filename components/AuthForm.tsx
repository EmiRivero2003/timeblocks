"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signInAction, signUpAction, type AuthState } from "@/app/auth/actions";

const initial: AuthState = { message: null };

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [state, action, pending] = useActionState(
    mode === "login" ? signInAction : signUpAction,
    initial,
  );
  return (
    <form
      action={action}
      className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-slate-700 bg-slate-900 p-8"
    >
      <div>
        <label htmlFor="email" className="mb-2 block font-medium text-white">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-lg border border-slate-500 bg-slate-950 p-3 text-white"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block font-medium text-white">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          className="w-full rounded-lg border border-slate-500 bg-slate-950 p-3 text-white"
        />
      </div>
      {state.message && (
        <p
          role={state.success ? "status" : "alert"}
          aria-live="polite"
          className={state.success ? "text-green-300" : "text-red-300"}
        >
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
      >
        {pending
          ? "Please wait..."
          : mode === "login"
            ? "Sign In"
            : "Create Account"}
      </button>
      <p className="text-center text-sm text-slate-300">
        {mode === "login" ? "New to TimeBlocks?" : "Already have an account?"}{" "}
        <Link
          className="font-medium text-blue-300 underline"
          href={mode === "login" ? "/register" : "/login"}
        >
          {mode === "login" ? "Register" : "Sign In"}
        </Link>
      </p>
    </form>
  );
}
