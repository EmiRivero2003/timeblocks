"use client";
import { useEffect, useState, type FormEvent } from "react";
import { api, errorMessage } from "@/lib/timeblocks-client";
import type { Category } from "@/lib/types";
import {
  Button,
  Card,
  EmptyState,
  PageHeader,
  Status,
  fieldClass,
} from "./TimeblocksUI";
export default function CategoryManager() {
  const [items, setItems] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#3b82f6");
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  async function load() {
    try {
      setItems(await api<Category[]>("/api/categories"));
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
    setName("");
    setColor("#3b82f6");
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api(
        editing ? `/api/categories?id=${editing}` : "/api/categories",
        editing ? "PATCH" : "POST",
        { name, color },
      );
      clear();
      setMessage("Category saved.");
      await load();
    } catch (e) {
      setMessage(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  async function remove(id: string) {
    if (
      !window.confirm(
        "Delete this category? Its blocks will remain uncategorized.",
      )
    )
      return;
    setBusy(true);
    try {
      await api(`/api/categories?id=${id}`, "DELETE");
      if (editing === id) clear();
      setMessage("Category deleted.");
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
        title="Categories"
        description="Organize your schedule into meaningful groups."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-xl font-semibold">
            {editing ? "Edit category" : "New category"}
          </h2>
          <form onSubmit={save} className="space-y-4">
            <label className="block">
              Name
              <input
                className={fieldClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={80}
              />
            </label>
            <label className="block">
              Color
              <input
                className="ml-3 h-10 w-16"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <Button disabled={busy} type="submit">
                Save category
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
          <h2 className="mb-4 text-xl font-semibold">Your categories</h2>
          {loading ? (
            <Status message="Loading categories..." />
          ) : items.length === 0 ? (
            <EmptyState>No categories yet. Create your first one.</EmptyState>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center gap-3 border-b border-slate-600 pb-3"
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full border border-white"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="min-w-0 break-all">{item.name}</span>
                  <div className="ml-auto flex gap-2">
                    <Button
                      disabled={busy}
                      onClick={() => {
                        setEditing(item.id);
                        setName(item.name);
                        setColor(item.color);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      disabled={busy}
                      onClick={() => void remove(item.id)}
                    >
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
