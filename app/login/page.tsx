import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
export const metadata: Metadata = { title: "Sign In", description: "Sign in to manage your personal TimeBlocks schedule.", robots: { index: false, follow: false } };
export default function LoginPage() {
  return <main className="min-h-screen bg-slate-950 px-6 py-20 text-white"><h1 className="mb-8 text-center text-4xl font-bold">Sign in to TimeBlocks</h1><AuthForm mode="login" /></main>;
}
