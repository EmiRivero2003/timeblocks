"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { message: string | null; success?: boolean };

const schema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Password must have at least 8 characters."),
});

export async function signInAction(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const result = schema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!result.success) return { message: result.error.issues[0]?.message ?? "Invalid credentials." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(result.data);
  if (error) {
  console.error("Supabase sign-in error:", error.message);
  return { message: error.message };
}
  revalidatePath("/", "layout");
  redirect("/calendar");
}

export async function signUpAction(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const result = schema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!result.success) return { message: result.error.issues[0]?.message ?? "Invalid registration." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(result.data);
  if (error) return { message: "Registration was not completed. Please try again." };
  if (!data.session) {
    return { message: "Check your email for the confirmation link, then sign in.", success: true };
  }
  revalidatePath("/", "layout");
  redirect("/calendar");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
