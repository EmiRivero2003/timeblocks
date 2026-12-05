"use client";
import { useEffect, useState, type FormEvent } from "react";
import { api, errorMessage } from "@/lib/timeblocks-client";
import type { Category, ScheduleBlock } from "@/lib/types";
import {
  Button,
  Card,
  EmptyState,
  PageHeader,
  Status,
  fieldClass,
} from "./TimeblocksUI";
const blank = {
  title: "",
  description: "",
  category_id: "",
  start_time: "",
  end_time: "",
};
function localValue(value: string) {
  const d = new Date(value);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
}
export default function BlockManager() {
  const [items, setItems] = useState<ScheduleBlock[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function load() {
    try {
      const [b, c] = await Promise.all([
        api<ScheduleBlock[]>("/api/blocks"),
        api<Category[]>("/api/categories"),
      ]);
      setItems(b);
      setCategories(c);
    } catch (e) {
      setMessage(errorMessage(e));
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
  function clear() {
    setEditing(null);
    setForm(blank);
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const start = new Date(form.start_time);
      const end = new Date(form.end_time);
      if (
        !Number.isFinite(start.getTime()) ||
        !Number.isFinite(end.getTime()) ||
        end <= start
      )
        throw new Error("End time must follow start time.");
      await api(
        editing ? `/api/blocks?id=${editing}` : "/api/blocks",
        editing ? "PATCH" : "POST",
        {
          ...form,
          category_id: form.category_id || null,
          start_time: start.toISOString(),
          end_time: end.toISOString(),
        },
      );
      clear();
      setMessage("Time block saved.");
      await load();
    } catch (e) {
      setMessage(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  async function remove(id: string) {
    if (!window.confirm("Delete this time block?")) return;
    setBusy(true);
    try {
      await api(`/api/blocks?id=${id}`, "DELETE");
      if (editing === id) clear();
      setMessage("Time block deleted.");
      await load();
    } catch (e) {
      setMessage(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHeader
        title="Calendar"
        description="Plan your days using time blocks. Times are displayed in your local timezone."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-xl font-semibold">
            {editing ? "Edit time block" : "New time block"}
          </h2>
          <form onSubmit={save} className="space-y-4">
            <label className="block">
              Title
              <input
                className={fieldClass}
                required
                maxLength={120}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </label>
            <label className="block">
              Description
              <textarea
                className={fieldClass}
                maxLength={2000}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>
            <label className="block">
              Category
              <select
                className={fieldClass}
                value={form.category_id}
                onChange={(e) =>
                  setForm({ ...form, category_id: e.target.value })
                }
              >
                <option value="">Uncategorized</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              Start
              <input
                className={fieldClass + " [color-scheme:dark]"}
                type="datetime-local"
                required
                value={form.start_time}
                onChange={(e) =>
                  setForm({ ...form, start_time: e.target.value })
                }
              />
            </label>
            <label className="block">
              End
              <input
                className={fieldClass + " [color-scheme:dark]"}
                type="datetime-local"
                required
                value={form.end_time}
                onChange={(e) => setForm({ ...form, end_time: e.target.value })}
              />
            </label>
            <div className="flex gap-2">
              <Button type="submit" disabled={busy}>
                Save block
              </Button>
              {editing && (
                <Button type="button" onClick={clear}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>
        <Card>
          <h2 className="mb-4 text-xl font-semibold">Your schedule</h2>
          {loading ? (
            <Status message="Loading schedule..." />
          ) : items.length === 0 ? (
            <EmptyState>No blocks yet. Plan your first activity.</EmptyState>
          ) : (
            <ul className="space-y-4">
              {items.map((b) => (
                <li key={b.id} className="border-b border-slate-600 pb-4">
                  <h3 className="break-words font-semibold">{b.title}</h3>
                  <p className="text-sm text-slate-200">
                    {new Date(b.start_time).toLocaleString()} –{" "}
                    {new Date(b.end_time).toLocaleString()}
                  </p>
                  <p className="flex items-center gap-2 text-sky-200">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 rounded-full border border-white"
                      style={{
                        backgroundColor:
                          categories.find((c) => c.id === b.category_id)
                            ?.color ?? "#64748b",
                      }}
                    />
                    {categories.find((c) => c.id === b.category_id)?.name ??
                      "Uncategorized"}
                  </p>
                  {b.description && (
                    <p className="break-words text-slate-200">
                      {b.description}
                    </p>
                  )}
                  <div className="mt-2 flex gap-2">
                    <Button
                      disabled={busy}
                      onClick={() => {
                        setEditing(b.id);
                        setForm({
                          title: b.title,
                          description: b.description ?? "",
                          category_id: b.category_id ?? "",
                          start_time: localValue(b.start_time),
                          end_time: localValue(b.end_time),
                        });
                      }}
                    >
                      Edit
                    </Button>
                    <Button disabled={busy} onClick={() => void remove(b.id)}>
                      Delete
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
      <Status message={message} />
    </>
  );
}
