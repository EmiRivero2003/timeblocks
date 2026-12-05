"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  message: string | null;
  success?: boolean;
};

const schema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Password must have at least 8 characters."),
});

export async function signInAction(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const result = schema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      message: result.error.issues[0]?.message ?? "Invalid credentials.",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword(result.data);

  if (error) {
    console.error("Supabase sign-in error:", error.message);

    return {
      message:
        "Unable to sign in. Please check your credentials and try again.",
      success: false,
    };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signUpAction(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const result = schema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      message: result.error.issues[0]?.message ?? "Invalid registration.",
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp(result.data);

  if (error) {
    return {
      message: "Registration was not completed. Please try again.",
      success: false,
    };
  }

  if (!data.session) {
    return {
      message: "Check your email for the confirmation link, then sign in.",
      success: true,
    };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signOutAction() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Supabase sign-out error:", error.message);
    throw new Error("Unable to sign out. Please try again.");
  }

  revalidatePath("/", "layout");
  redirect("/login");
}

export async function forgotPasswordAction(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const result = z
    .email("Enter a valid email address.")
    .safeParse(formData.get("email"));

  if (!result.success) {
    return {
      message: "Enter a valid email address.",
      success: false,
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(result.data);

  if (error) {
    console.error("Password recovery error:", error.message);

    return {
      message: "Unable to process your request. Please try again.",
      success: false,
    };
  }

  return {
    message:
      "If an account exists with this email, you will receive a password reset link.",
    success: true,
  };
}
