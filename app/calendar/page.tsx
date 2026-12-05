import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/auth/actions";

export const metadata: Metadata = { title: "My Calendar", description: "Your private TimeBlocks schedule.", robots: { index: false, follow: false } };

export default async function CalendarPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-blue-400">TimeBlocks</p><h1 className="mt-2 text-4xl font-bold">My Calendar</h1></div>
          <form action={signOutAction}><button className="rounded-lg border border-slate-600 px-5 py-3 font-semibold hover:bg-slate-800">Sign Out</button></form>
        </header>
        <section className="mt-12 rounded-2xl border border-slate-700 bg-slate-900 p-8">
          <h2 className="text-2xl font-bold">Your private workspace is ready</h2>
          <p className="mt-4 text-slate-300">Authentication and protected sessions are now integrated. The editable weekly calendar, schedule block CRUD and categories are Week 06 carryover items.</p>
        </section>
      </div>
    </main>
  );
}
