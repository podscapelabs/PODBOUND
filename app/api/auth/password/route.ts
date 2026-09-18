import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "The password request could not be read." }, { status: 400 });
  }
  const password = String(body.password || "");
  if (password.length < 10) return NextResponse.json({ ok: false, message: "Password must be at least 10 characters." }, { status: 400 });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false, message: "Sign in before changing your password." }, { status: 401 });

  const admin = createAdminClient();
  const { data, error: lookupError } = await admin.auth.admin.getUserById(user.id);
  if (lookupError || !data.user) return NextResponse.json({ ok: false, message: "The password could not be updated." }, { status: 500 });
  const { error } = await admin.auth.admin.updateUserById(user.id, {
    password,
    app_metadata: {
      ...data.user.app_metadata,
      must_change_password: false,
      temporary_password_cleared_at: new Date().toISOString(),
    },
  });
  if (error) return NextResponse.json({ ok: false, message: "The password could not be updated." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
