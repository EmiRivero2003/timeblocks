"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, errorMessage } from "@/lib/timeblocks-client";
import type { Category, ScheduleBlock } from "@/lib/types";
import { Card, PageHeader, EmptyState, Status, Button } from "./TimeblocksUI";

export default function TimeblocksDashboard() {
  const [blocks, setBlocks] = useState<ScheduleBlock[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");

    try {
      const [b, c] = await Promise.all([
        api<ScheduleBlock[]>("/api/blocks"),
        api<Category[]>("/api/categories"),
      ]);

      setBlocks(b);
      setCategories(c);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
        void load();
    }, 0);

    return () => window.clearTimeout(timer);
    }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const daily = blocks.filter(
    (b) => new Date(b.start_time) < tomorrow && new Date(b.end_time) > today,
  );

  const hours = daily.reduce(
    (sum, b) =>
      sum +
      (Math.min(Date.parse(b.end_time), tomorrow.getTime()) -
        Math.max(Date.parse(b.start_time), today.getTime())) /
        3600000,
    0,
  );

  const statistics = [
    { label: "Today's blocks", value: daily.length },
    { label: "Planned hours", value: hours.toFixed(1) },
    { label: "Categories", value: categories.length },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="See your plan for today and organize your time."
      />

      {loading ? (
        <Status message="Loading dashboard..." />
      ) : error ? (
        <Card>
          <Status message={error} />
          <Button onClick={() => void load()}>Try again</Button>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {statistics.map(({ label, value }) => (
              <Card key={label}>
                <h2 className="text-slate-200">{label}</h2>

                <p className="mt-2 text-3xl font-bold text-white">{value}</p>
              </Card>
            ))}
          </div>

          <div className="mt-6">
            <Card>
              <h2 className="mb-4 text-xl font-semibold text-white">
                Today&apos;s schedule
              </h2>

              {daily.length === 0 ? (
                <EmptyState>No activities scheduled for today.</EmptyState>
              ) : (
                <ul className="space-y-3">
                  {daily.map((b) => (
                    <li
                      key={b.id}
                      className="rounded-xl border border-slate-700 bg-slate-950/50 p-4"
                    >
                      <span className="font-semibold text-white">
                        {b.title}
                      </span>

                      <p className="mt-1 text-sm text-slate-200">
                        {new Date(b.start_time).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {" – "}
                        {new Date(b.end_time).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-col gap-3 border-t border-slate-700 pt-5 sm:flex-row">
                <Link
                  href="/calendar"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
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
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                  Manage schedule
                </Link>

                <Link
                  href="/categories"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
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
                    <path d="M20 13 13 20 3 10V3h7z" />
                    <circle cx="7.5" cy="7.5" r="1" />
                  </svg>
                  Manage categories
                </Link>
              </div>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
