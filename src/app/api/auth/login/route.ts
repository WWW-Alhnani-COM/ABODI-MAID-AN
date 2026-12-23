import { NextResponse } from "next/server";

import { createSession, verifyPassword, type PublicUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {\n    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });\n  }\n  const input = body as { email?: unknown; password?: unknown };
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (!email || !password || email.length > 320 || password.length > 128) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  try {
    const database = getDatabase();
    const rows = await database<{
      id: string;
      email: string;
      display_name: string;
      role: "user" | "admin";
      password_hash: string;
    }>`
      SELECT id, email, display_name, role, password_hash
      FROM users
      WHERE lower(email) = ${email}
      LIMIT 1
    `;

    const account = rows[0];
    if (!account || !(await verifyPassword(password, account.password_hash))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    await createSession(account.id);
    const user: PublicUser = {
      id: account.id,
      email: account.email,
      displayName: account.display_name,
      role: account.role,
    };
    return NextResponse.json({ user }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Sign-in is temporarily unavailable." }, { status: 503 });
  }
}
