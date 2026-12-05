import type { ReactNode, ButtonHTMLAttributes } from "react";
export const fieldClass =
  "w-full rounded-lg border border-slate-500 bg-slate-950 p-3 text-white placeholder:text-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300";
export function Button({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`rounded-lg bg-blue-800 px-4 py-2 font-semibold text-white hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 disabled:opacity-70 ${className}`}
    />
  );
}
export function Card({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-600 bg-slate-900 p-5 text-white">
      {children}
    </section>
  );
}
export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-200">{description}</p>
    </header>
  );
}
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-slate-500 p-5 text-slate-200">
      {children}
    </p>
  );
}
export function Status({ message }: { message: string }) {
  return (
    <p role="status" aria-live="polite" className="my-3 text-slate-100">
      {message}
    </p>
  );
}
