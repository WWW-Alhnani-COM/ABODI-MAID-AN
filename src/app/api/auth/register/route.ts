import { NextResponse } from "next/server";
import { createSession, hashPassword, type PublicUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const input = body as { name?: unknown; email?: unknown; password?: unknown };
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Name must be between 2 and 100 characters." }, { status: 400 });
  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (password.length < 8 || password.length > 128) return NextResponse.json({ error: "Password must be between 8 and 128 characters." }, { status: 400 });

  let stage = "password_hash";
  try {
    const passwordHash = await hashPassword(password);
    stage = "database_connect";
    const database = getDatabase();
    stage = "insert_user";
    const rows = await database<{ id: string; email: string; display_name: string; role: "user" | "admin" }[]>`
      INSERT INTO users (email, display_name, password_hash)
      VALUES (${email}, ${name}, ${passwordHash})
      RETURNING id, email, display_name, role
    `;
    const created = rows[0];
    if (!created) return NextResponse.json({ error: "Unable to create account." }, { status: 500 });

    const user: PublicUser = { id: created.id, email: created.email, displayName: created.display_name, role: created.role };
    stage = "create_session";
    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    const errorName = error instanceof Error ? error.name : "UnknownError";
    const errorCode = typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" ? error.code : undefined;
    // Never log request data, credentials, raw database messages, or session material.
    console.error("[auth.register] operation failed", { stage, errorName, errorCode });
    return NextResponse.json({ error: "Registration is temporarily unavailable." }, { status: 503 });
  }
}
