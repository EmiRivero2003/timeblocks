import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
export const metadata: Metadata = {
  title: "Register",
  description: "Create your TimeBlocks account and organize your schedule.",
  robots: { index: false, follow: false },
};
export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-20 text-white">
      <h1 className="mb-8 text-center text-4xl font-bold">
        Create your TimeBlocks account
      </h1>
      <AuthForm mode="register" />
    </main>
  );
}
