"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/auth/actions";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { name: "Calendar", href: "/calendar", icon: "calendar" },
  { name: "Categories", href: "/categories", icon: "categories" },
];

function NavIcon({ name }: { name: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "dashboard" && (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </>
      )}

      {name === "calendar" && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </>
      )}

      {name === "categories" && (
        <>
          <path d="M20 13 13 20 3 10V3h7z" />
          <circle cx="7.5" cy="7.5" r="1" />
        </>
      )}

      {name === "logout" && (
        <>
          <path d="M10 17l5-5-5-5M15 12H3" />
          <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
        </>
      )}
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="mb-8 rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 no-underline"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <NavIcon name="calendar" />
          </span>

          <span>
            <span className="block text-xl font-bold text-white">
              Time<span className="text-blue-400">Blocks</span>
            </span>

            <span className="block text-xs text-slate-300">Own your time.</span>
          </span>
        </Link>

        <form action={signOutAction}>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-red-400 hover:bg-red-950 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <NavIcon name="logout" />
            Sign out
          </button>
        </form>
      </div>

      <div className="my-4 border-t border-slate-700" />

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <NavIcon name={item.icon} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
