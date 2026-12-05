import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");

  if (tokenHash && (type === "email" || type === "recovery")) {
    const supabase = await createClient();

    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });

    if (!error) {
      const destination = type === "recovery" ? "/reset-password" : "/calendar";

      return NextResponse.redirect(new URL(destination, request.url));
    }
  }

  const errorDestination =
    type === "recovery"
      ? "/forgot-password?error=invalid_link"
      : "/login?error=confirmation_failed";

  return NextResponse.redirect(new URL(errorDestination, request.url));
}
