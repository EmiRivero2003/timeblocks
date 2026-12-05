import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const categorySchema = z.object({
  name: z.string().trim().min(1).max(80),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
const blockSchema = z
  .object({
    title: z.string().trim().min(1).max(120),
    description: z.string().max(2000),
    category_id: z.string().uuid().nullable(),
    start_time: z.string().datetime({ offset: true }),
    end_time: z.string().datetime({ offset: true }),
  })
  .refine((v) => Date.parse(v.end_time) > Date.parse(v.start_time), {
    message: "End time must follow start time.",
  });
const idSchema = z.string().uuid();
const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export function makeHandlers(table: "categories" | "schedule_blocks") {
  const schema = table === "categories" ? categorySchema : blockSchema;
  async function handle(
    request: Request,
    method: "GET" | "POST" | "PATCH" | "DELETE",
  ) {
    try {
      const db = await createClient();
      const {
        data: { user },
        error: authError,
      } = await db.auth.getUser();
      if (authError || !user) return fail("Please sign in.", 401);
      if (method === "GET") {
        const { data, error } = await db
          .from(table)
          .select("*")
          .eq("user_id", user.id)
          .order(table === "categories" ? "name" : "start_time");
        return error
          ? fail("Unable to load records.", 500)
          : NextResponse.json(data);
      }
      const id = new URL(request.url).searchParams.get("id");
      if (method !== "POST" && !idSchema.safeParse(id).success)
        return fail("Invalid record ID.", 400);
      if (method === "DELETE") {
        const { data, error } = await db
          .from(table)
          .delete()
          .eq("id", id!)
          .eq("user_id", user.id)
          .select("id")
          .maybeSingle();
        return error
          ? fail("Unable to delete record.", 400)
          : data
            ? NextResponse.json({ ok: true })
            : fail("Record not found.", 404);
      }
      const body: unknown = await request.json().catch(() => null);
      const parsed = schema.safeParse(body);
      if (!parsed.success)
        return fail(parsed.error.issues[0]?.message ?? "Invalid data.", 400);
      const query =
        method === "POST"
          ? db.from(table).insert({ ...parsed.data, user_id: user.id })
          : db
              .from(table)
              .update(parsed.data)
              .eq("id", id!)
              .eq("user_id", user.id);
      const { data, error } = await query.select().maybeSingle();
      if (error)
        return fail(
          error.code === "23505"
            ? "A record with that name already exists."
            : "Unable to save record. Check your input.",
          400,
        );
      return data
        ? NextResponse.json(data, { status: method === "POST" ? 201 : 200 })
        : fail("Record not found.", 404);
    } catch {
      return fail("Unexpected server error.", 500);
    }
  }
  return {
    GET: (r: Request) => handle(r, "GET"),
    POST: (r: Request) => handle(r, "POST"),
    PATCH: (r: Request) => handle(r, "PATCH"),
    DELETE: (r: Request) => handle(r, "DELETE"),
  };
}
